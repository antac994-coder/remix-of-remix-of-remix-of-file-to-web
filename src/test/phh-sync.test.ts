import { describe, expect, it } from "vitest";

import {
  accountsToDelete,
  accountToDoc,
  adminCan,
  canWriteAdminKey,
  mergeAdminState,
  newLogEntries,
  bankFailureReason,
  matVongFailureReason,
  pickPlayerQueues,
  profileToAccount,
  rouletteFailureReason,
  splitAdminState,
  userIdFromAdminEntry,
} from "@/lib/phh-sync";

describe("Phủ Hách Hòa cloud sync rules", () => {
  it("never stores a password hash or the account status inside the profile document", () => {
    const doc = accountToDoc({
      id: "x",
      username: "lan",
      passHash: "abc",
      suspended: true,
      approved: true,
      identity: "Thẩm Thanh Lan",
      assets: { hb: 10 },
    });
    expect(doc).toEqual({ identity: "Thẩm Thanh Lan", assets: { hb: 10 } });
  });

  it("takes approval and suspension from the account record, not from the profile document", () => {
    const account = profileToAccount({
      id: "11111111-1111-4111-8111-111111111111",
      username: "lan",
      data: { identity: "Lan", approved: true, suspended: false, username: "hacker" },
      suspended: true,
      approved: false,
    });
    expect(account["approved"]).toBe(false);
    expect(account["suspended"]).toBe(true);
    expect(account["username"]).toBe("lan");
  });

  it("keeps the admin roster and audit log out of the part every visitor can read", () => {
    const { shared, restricted } = splitAdminState({
      accounts: [{ id: "qtv_1", username: "qtv", passHash: "secret" }],
      logs: [{ action: "x" }],
      siteNotices: [{ id: "n1" }],
    });
    expect(shared).toEqual({ siteNotices: [{ id: "n1" }] });
    expect(restricted["accounts"]).toEqual([{ id: "qtv_1", username: "qtv" }]);
    expect(restricted["logs"]).toEqual([{ action: "x" }]);
  });

  it("lets a player send only the review queues of the shared admin document", () => {
    const picked = pickPlayerQueues({
      rumors: [1],
      deductions: [2],
      traceActions: [3],
      siteNotices: [4],
      mvRates: { normal: 100 },
    });
    expect(Object.keys(picked).sort()).toEqual(["deductions", "rumors", "traceActions"]);
  });

  it("only maps admin roster entries that carry a real account id", () => {
    expect(userIdFromAdminEntry("qtv_11111111-1111-4111-8111-111111111111")).toBe(
      "11111111-1111-4111-8111-111111111111",
    );
    expect(userIdFromAdminEntry("acc_root")).toBeNull();
  });
});

describe("Phủ Hách Hòa bank refusals", () => {
  it("names why the server refused a money operation", () => {
    expect(bankFailureReason("insufficient_funds")).toBe("insufficient_funds");
    expect(bankFailureReason("P0001: not_allowed")).toBe("not_allowed");
    expect(bankFailureReason("lot_not_available")).toBe("lot_not_available");
    expect(bankFailureReason("connection reset")).toBe("failed");
    expect(bankFailureReason("P0001: too_many_pending")).toBe("too_many_pending");
    expect(bankFailureReason("bad_request")).toBe("bad_request");
  });
});

describe("Phủ Hách Hòa roulette refusals", () => {
  it("maps private rate, target, and permission errors without leaking database messages", () => {
    expect(rouletteFailureReason("not_allowed")).toBe("not_allowed");
    expect(rouletteFailureReason("bad_weights")).toBe("bad_weights");
    expect(rouletteFailureReason("unknown_target")).toBe("unknown_target");
    expect(rouletteFailureReason("connection reset")).toBe("failed");
  });
});

describe("Phủ Hách Hòa Mật Vọng refusals", () => {
  it("maps the server-side wallet and weekly-quota checks", () => {
    expect(matVongFailureReason("insufficient_hk")).toBe("insufficient_hk");
    expect(matVongFailureReason("insufficient_tokens")).toBe("insufficient_tokens");
    expect(matVongFailureReason("quota_exhausted")).toBe("quota_exhausted");
    expect(matVongFailureReason("rumor_not_approved")).toBe("rumor_not_approved");
    expect(matVongFailureReason("database connection reset")).toBe("failed");
  });
});

describe("Phủ Hách Hòa admin permissions", () => {
  const content = { role: "QTV Nội dung & Bản đồ", permissions: ["content:rules", "content:map"], active: true };

  it("gives a full admin every permission and a locked admin none", () => {
    expect(adminCan({ role: "Siêu QTV", permissions: [], active: true }, "lots:supreme")).toBe(true);
    expect(adminCan({ role: "QTV Thẩm án", permissions: ["system:supreme"], active: true }, "mtad:spin")).toBe(true);
    expect(adminCan({ role: "Siêu QTV", permissions: [], active: false }, "mtad:read")).toBe(false);
    expect(adminCan(content, "content:map")).toBe(true);
    expect(adminCan(content, "economy:ledger")).toBe(false);
    expect(adminCan(null, "content:map")).toBe(false);
  });

  it("saves only the parts of the admin document the admin's permissions cover", () => {
    const merged = mergeAdminState(
      { siteNotices: [1], mvRates: { normal: 50 }, wallets: [{ hb: 10 }] },
      { siteNotices: [1, 2], mvRates: { normal: 99 }, wallets: [{ hb: 999 }], tqtpWeights: [1] },
      content,
    );
    expect(merged).toEqual({ siteNotices: [1, 2], mvRates: { normal: 50 }, wallets: [{ hb: 10 }] });
  });

  it("lets only the backup permission change parts no module owns", () => {
    expect(canWriteAdminKey(content, "somethingNew")).toBe(false);
    expect(canWriteAdminKey({ role: "x", permissions: ["system:backup"], active: true }, "somethingNew")).toBe(true);
  });

  it("sends only audit entries added since the last save", () => {
    const saved = JSON.stringify({ action: "b" });
    expect(newLogEntries([{ action: "c" }, { action: "b" }, { action: "a" }], saved)).toEqual([{ action: "c" }]);
    expect(newLogEntries([{ action: "b" }], saved)).toEqual([]);
    expect(newLogEntries([{ action: "x" }], null)).toEqual([{ action: "x" }]);
  });
});

describe("accounts removed by an admin", () => {
  const known = ["own", "a", "b"];

  it("removes the accounts an admin took off the list, never their own", () => {
    expect(accountsToDelete(known, new Set(["a"]), "own", { manages: true, trusted: true })).toEqual(["b"]);
  });

  it("removes nothing when the page's list is an old copy the browser could not replace", () => {
    expect(accountsToDelete(known, new Set<string>(), "own", { manages: true, trusted: false })).toEqual([]);
  });

  it("removes nothing for an admin who may not manage players", () => {
    expect(accountsToDelete(known, new Set<string>(), "own", { manages: false, trusted: true })).toEqual([]);
  });
});

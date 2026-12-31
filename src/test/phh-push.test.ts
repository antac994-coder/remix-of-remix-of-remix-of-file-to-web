// @vitest-environment node
import { describe, expect, it } from "vitest";
import { p256 } from "@noble/curves/nist.js";

import { parseMyQuests, questPushText } from "@/lib/phh-quest-rules";
import {
  encryptPush,
  fromBase64Url,
  toBase64Url,
  vapidHeader,
  vapidKeyFromSeed,
} from "@/lib/web-push.server";

describe("device notifications", () => {
  // The worked example of RFC 8291, section 5: any browser decrypts what matches it.
  it("encrypts a message exactly as the Web Push standard specifies", async () => {
    const body = await encryptPush(
      {
        p256dh:
          "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4",
        auth: "BTBZMqHH6r4Tts7J_aSIgg",
      },
      "When I grow up, I want to be a watermelon",
      {
        salt: fromBase64Url("DGv6ra1nlYgDCS1FRnbzlw"),
        secret: fromBase64Url("yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw"),
      },
    );
    expect(toBase64Url(body)).toBe(
      "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN",
    );
  });

  it("signs with one stable key per seed that the push service can verify", async () => {
    const key = await vapidKeyFromSeed("a-test-seed");
    expect(toBase64Url((await vapidKeyFromSeed("a-test-seed")).publicKey)).toBe(toBase64Url(key.publicKey));
    const header = await vapidHeader("https://fcm.googleapis.com/fcm/send/x", "https://phh.test", key, 0);
    const [head = "", claims = "", signature = ""] = (/t=([^,]+)/.exec(header)?.[1] ?? "").split(".");
    expect(JSON.parse(new TextDecoder().decode(fromBase64Url(claims)))).toEqual({
      aud: "https://fcm.googleapis.com",
      exp: 43200,
      sub: "https://phh.test",
    });
    const signed = new TextEncoder().encode(`${head}.${claims}`);
    expect(p256.verify(fromBase64Url(signature), signed, key.publicKey)).toBe(true);
  });

  it("never puts a hint's title on the lock screen", () => {
    const text = questPushText([{ kind: "hint", title: "Kẻ nội gián ở Ngự Thư Phòng" }]);
    expect(JSON.stringify(text)).not.toContain("nội gián");
    expect(questPushText([{ kind: "side", title: "Dò la chợ Tây" }]).body).toBe(
      "Nhiệm vụ phụ mới: Dò la chợ Tây",
    );
  });

  it("drops malformed quests instead of locking the page on them", () => {
    const parsed = parseMyQuests({
      active: true,
      items: [{ id: "a", kind: "hint", status: "pending", title: null }, { id: "b", kind: "boss" }],
    });
    expect(parsed.items.map((item) => item.id)).toEqual(["a"]);
  });
});

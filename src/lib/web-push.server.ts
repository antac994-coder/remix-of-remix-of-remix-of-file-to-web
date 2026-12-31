// Web Push without a messaging provider: the message is encrypted for one browser (RFC 8291)
// and signed with this app's own key (VAPID, RFC 8292), then posted to that browser's push
// service, which wakes the device even while the browser is closed.
import { p256 } from "@noble/curves/nist.js";

export interface PushTarget {
  endpoint: string;
  p256dh: string;
  auth: string;
}

const encoder = new TextEncoder();

export function toBase64Url(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function fromBase64Url(text: string): Uint8Array<ArrayBuffer> {
  const binary = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function concat(...parts: Uint8Array[]): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

async function hkdf(
  salt: Uint8Array,
  secret: Uint8Array,
  info: Uint8Array,
  length: number,
): Promise<Uint8Array<ArrayBuffer>> {
  const key = await crypto.subtle.importKey("raw", concat(secret), "HKDF", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "HKDF", hash: "SHA-256", salt: concat(salt), info: concat(info) },
    key,
    length * 8,
  );
  return new Uint8Array(bits);
}

/** The app's signing key, derived from its stored random seed so no key pair has to be handled by hand. */
export async function vapidKeyFromSeed(seed: string): Promise<{ secret: Uint8Array; publicKey: Uint8Array }> {
  const material = await hkdf(encoder.encode("phh-web-push"), encoder.encode(seed), encoder.encode("vapid"), 48);
  const { secretKey, publicKey } = p256.keygen(material);
  return { secret: secretKey, publicKey: p256.Point.fromBytes(publicKey).toBytes(false) };
}

export async function vapidHeader(
  endpoint: string,
  subject: string,
  key: { secret: Uint8Array; publicKey: Uint8Array },
  nowMs: number,
): Promise<string> {
  const part = (value: unknown) => toBase64Url(encoder.encode(JSON.stringify(value)));
  const unsigned = `${part({ typ: "JWT", alg: "ES256" })}.${part({
    aud: new URL(endpoint).origin,
    exp: Math.floor(nowMs / 1000) + 12 * 60 * 60,
    sub: subject,
  })}`;
  const signature = p256.sign(encoder.encode(unsigned), key.secret);
  return `vapid t=${unsigned}.${toBase64Url(signature)}, k=${toBase64Url(key.publicKey)}`;
}

/** Encrypts one message for one browser as a single aes128gcm record. */
export async function encryptPush(
  target: Pick<PushTarget, "p256dh" | "auth">,
  message: string,
  fixed?: { salt: Uint8Array; secret: Uint8Array },
): Promise<Uint8Array<ArrayBuffer>> {
  const browserKey = fromBase64Url(target.p256dh);
  const secret = fixed?.secret ?? p256.utils.randomSecretKey();
  const salt = fixed?.salt ?? crypto.getRandomValues(new Uint8Array(16));
  const ownKey = p256.getPublicKey(secret, false);
  const shared = p256.getSharedSecret(secret, browserKey).slice(1, 33);
  const input = await hkdf(
    fromBase64Url(target.auth),
    shared,
    concat(encoder.encode("WebPush: info\0"), browserKey, ownKey),
    32,
  );
  const contentKey = await hkdf(salt, input, encoder.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, input, encoder.encode("Content-Encoding: nonce\0"), 12);
  const aes = await crypto.subtle.importKey("raw", contentKey, "AES-GCM", false, ["encrypt"]);
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    aes,
    concat(encoder.encode(message), new Uint8Array([2])),
  );
  const recordSize = new Uint8Array([0, 0, 16, 0]);
  return concat(salt, recordSize, new Uint8Array([ownKey.length]), ownKey, new Uint8Array(sealed));
}

export type PushOutcome = "sent" | "gone" | "failed";

export async function sendPush(
  target: PushTarget,
  message: string,
  subject: string,
  key: { secret: Uint8Array; publicKey: Uint8Array },
): Promise<PushOutcome> {
  try {
    const response = await fetch(target.endpoint, {
      method: "POST",
      headers: {
        Authorization: await vapidHeader(target.endpoint, subject, key, Date.now()),
        "Content-Encoding": "aes128gcm",
        "Content-Type": "application/octet-stream",
        TTL: String(3 * 24 * 60 * 60),
        Urgency: "high",
      },
      body: await encryptPush(target, message),
    });
    if (response.ok) {
      await response.body?.cancel();
      return "sent";
    }
    const detail = (await response.text()).slice(0, 300);
    // The browser dropped this subscription; it will never work again.
    if (response.status === 404 || response.status === 410) return "gone";
    console.error(`[web-push] ${new URL(target.endpoint).host} answered ${response.status}: ${detail}`);
    return "failed";
  } catch (error) {
    console.error("[web-push] could not send", error);
    return "failed";
  }
}

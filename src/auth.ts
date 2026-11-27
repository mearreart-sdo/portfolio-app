const HASH = "a9269ec1ef1c94d11b9264e678171e859b0c54c1d4d4d2973dd805f25d5d371d";
const STORAGE_KEY = "portfolio_auth_v1";

export function isAuthed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === HASH;
  } catch {
    return false;
  }
}

export function setAuthed() {
  sessionStorage.setItem(STORAGE_KEY, HASH);
}

export async function sha256(text: string) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function passwordMatches(password: string) {
  return (await sha256(password)) === HASH;
}

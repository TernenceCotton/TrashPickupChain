const STORAGE_PREFIX = "fhevm.publicKey.";

export interface PublicKeyData {
  publicKey: string;
  publicParams: string;
}

export async function publicKeyStorageGet(
  aclAddress: `0x${string}`
): Promise<PublicKeyData> {
  try {
    const key = STORAGE_PREFIX + aclAddress.toLowerCase();
    const stored = localStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn("[PublicKeyStorage] Failed to load public key", e);
  }
  return { publicKey: "", publicParams: "" };
}

export async function publicKeyStorageSet(
  aclAddress: `0x${string}`,
  publicKey: string,
  publicParams: string
): Promise<void> {
  try {
    const key = STORAGE_PREFIX + aclAddress.toLowerCase();
    const data: PublicKeyData = { publicKey, publicParams };
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn("[PublicKeyStorage] Failed to save public key", e);
  }
}






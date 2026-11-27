import type { PayloadRequest } from "payload";

export type Host = (command: string, args?: Record<string, unknown>) => Promise<unknown>;

export const hostOf = (req: PayloadRequest): Host | undefined => req.context?.host as Host | undefined;

interface FileStore {
  getFile(collection: string, filename: string): Promise<{ blob: Blob } | undefined>;
}

export async function uploadedBase64(req: PayloadRequest, collection: string, filename: string) {
  const store = (req.payload as unknown as { store?: FileStore }).store;
  const file = await store?.getFile(collection, filename);
  if (!file) return undefined;
  const bytes = new Uint8Array(await file.blob.arrayBuffer());
  let text = "";
  for (let i = 0; i < bytes.length; i += 0x8000) text += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(text);
}

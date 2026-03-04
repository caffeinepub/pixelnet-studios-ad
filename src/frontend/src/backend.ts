// Minimal backend stub for PixelNet Studios ad (frontend-only app)
import { Actor, HttpAgent } from "@dfinity/agent";


export interface backendInterface {}

export interface CreateActorOptions {
  agentOptions?: Record<string, unknown>;
  agent?: HttpAgent;
  processError?: (err: unknown) => never;
}

export class ExternalBlob {
  private url?: string;
  private bytes?: Uint8Array;
  onProgress?: (progress: number) => void;

  static fromURL(url: string): ExternalBlob {
    const blob = new ExternalBlob();
    blob.url = url;
    return blob;
  }

  static fromBytes(bytes: Uint8Array): ExternalBlob {
    const blob = new ExternalBlob();
    blob.bytes = bytes;
    return blob;
  }

  async getBytes(): Promise<Uint8Array> {
    if (this.bytes) return this.bytes;
    if (this.url) {
      const res = await fetch(this.url);
      return new Uint8Array(await res.arrayBuffer());
    }
    return new Uint8Array();
  }

  getURL(): string | undefined {
    return this.url;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const idlFactory = ({ IDL }: { IDL: any }) => {
  return IDL.Service({});
};

export const init = () => [];

export async function createActor(
  canisterId: string,
  _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  _downloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>,
  options?: CreateActorOptions,
): Promise<backendInterface> {
  const agent = options?.agent ?? new HttpAgent({ ...options?.agentOptions });
  return Actor.createActor<backendInterface>(idlFactory as Parameters<typeof Actor.createActor>[0], {
    agent,
    canisterId,
  }) as backendInterface;
}

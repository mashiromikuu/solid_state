import type { ComputeProvider } from "./compute-provider";
import { computeRibbonEigenstate, computeRibbonSpectrum, type EigenstateRequest, type EigenstateResult, type RibbonRequest, type RibbonResult } from "@/lib/numerics";

type RibbonProviderRequest =
  | { kind: "spectrum"; payload: RibbonRequest }
  | { kind: "eigenstate"; payload: EigenstateRequest };

type RibbonProviderResult =
  | { kind: "spectrum"; payload: RibbonResult }
  | { kind: "eigenstate"; payload: EigenstateResult };

export class RibbonProvider implements ComputeProvider<RibbonProviderRequest, RibbonProviderResult> {
  readonly mode = "worker" as const;

  async compute(req: RibbonProviderRequest, opts?: { signal?: AbortSignal }): Promise<RibbonProviderResult> {
    if (opts?.signal?.aborted) {
      throw new DOMException("Ribbon computation aborted", "AbortError");
    }

    if (typeof Worker === "undefined") {
      return this.computeFallback(req);
    }

    return new Promise((resolve, reject) => {
      const worker = new Worker(new URL("../../workers/ribbon.worker.ts", import.meta.url), { type: "module" });
      const id = crypto.randomUUID();
      const abort = () => {
        worker.terminate();
        reject(new DOMException("Ribbon computation aborted", "AbortError"));
      };
      opts?.signal?.addEventListener("abort", abort, { once: true });
      worker.onmessage = (event: MessageEvent) => {
        const message = event.data as { id: string; ok: boolean; payload?: RibbonProviderResult; error?: string };
        if (message.id !== id) {
          return;
        }
        worker.terminate();
        opts?.signal?.removeEventListener("abort", abort);
        if (message.ok && message.payload) {
          resolve(message.payload);
        } else {
          reject(new Error(message.error ?? "Ribbon worker failed"));
        }
      };
      worker.onerror = (event) => {
        worker.terminate();
        opts?.signal?.removeEventListener("abort", abort);
        reject(new Error(event.message));
      };
      worker.postMessage({ id, ...req });
    });
  }

  estimateCost(req: RibbonProviderRequest) {
    const payload = req.payload;
    const W = "W" in payload ? payload.W : 40;
    const kSamples = "kSamples" in payload ? payload.kSamples : 101;
    return W * kSamples > 2400 ? "long" : "short";
  }

  private async computeFallback(req: RibbonProviderRequest): Promise<RibbonProviderResult> {
    if (req.kind === "spectrum") {
      return { kind: "spectrum", payload: computeRibbonSpectrum(req.payload) };
    }
    return { kind: "eigenstate", payload: computeRibbonEigenstate(req.payload) };
  }
}

export const ribbonProvider = new RibbonProvider();

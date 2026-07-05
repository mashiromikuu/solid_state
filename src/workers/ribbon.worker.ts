import { computeRibbonEigenstate, computeRibbonSpectrum, type EigenstateRequest, type RibbonRequest } from "@/lib/numerics";

self.onmessage = (event: MessageEvent) => {
  const message = event.data as
    | { id: string; kind: "spectrum"; payload: RibbonRequest }
    | { id: string; kind: "eigenstate"; payload: EigenstateRequest };

  try {
    const payload =
      message.kind === "spectrum"
        ? { kind: "spectrum" as const, payload: computeRibbonSpectrum(message.payload) }
        : { kind: "eigenstate" as const, payload: computeRibbonEigenstate(message.payload) };
    self.postMessage({ id: message.id, ok: true, payload });
  } catch (error) {
    self.postMessage({ id: message.id, ok: false, error: error instanceof Error ? error.message : String(error) });
  }
};

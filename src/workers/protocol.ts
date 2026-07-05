import type { ComputeMode } from "@/demos/schema";

export type WorkerJobKind = "ribbon-spectrum" | "eigenstate" | "custom-d-vector";

export interface WorkerRequest<TPayload = unknown> {
  id: string;
  kind: WorkerJobKind;
  payload: TPayload;
}

export interface WorkerProgress {
  id: string;
  phase: "queued" | "running" | "complete" | "error";
  progress: number;
  message?: string;
}

export interface WorkerSuccess<TPayload = unknown> {
  id: string;
  ok: true;
  mode: Extract<ComputeMode, "worker">;
  payload: TPayload;
}

export interface WorkerFailure {
  id: string;
  ok: false;
  mode: Extract<ComputeMode, "worker">;
  error: string;
}

export type WorkerResponse<TPayload = unknown> = WorkerProgress | WorkerSuccess<TPayload> | WorkerFailure;

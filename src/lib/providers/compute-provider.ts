import type { ComputeMode } from "@/demos/schema";

export type ComputeCost = "instant" | "short" | "long";

export interface ComputeProvider<Req, Res> {
  mode: ComputeMode;
  compute(req: Req, opts?: { signal?: AbortSignal }): Promise<Res>;
  estimateCost(req: Req): ComputeCost;
}

export class InlineProvider<Req, Res> implements ComputeProvider<Req, Res> {
  readonly mode = "inline" as const;

  constructor(private readonly fn: (req: Req, opts?: { signal?: AbortSignal }) => Res | Promise<Res>) {}

  compute(req: Req, opts?: { signal?: AbortSignal }): Promise<Res> {
    return Promise.resolve(this.fn(req, opts));
  }

  estimateCost(): ComputeCost {
    return "instant";
  }
}

export class WorkerProvider<Req, Res> implements ComputeProvider<Req, Res> {
  readonly mode = "worker" as const;

  async compute(req: Req, opts?: { signal?: AbortSignal }): Promise<Res> {
    void req;
    void opts;
    throw new Error("WorkerProvider is a skeleton stub until L2 ribbon implementation.");
  }

  estimateCost(): ComputeCost {
    return "long";
  }
}

export class PrecomputedProvider<Req, Res> implements ComputeProvider<Req, Res> {
  readonly mode = "precomputed" as const;

  async compute(req: Req, opts?: { signal?: AbortSignal }): Promise<Res> {
    void req;
    void opts;
    throw new Error("PrecomputedProvider is reserved for static datasets.");
  }

  estimateCost(): ComputeCost {
    return "short";
  }
}

export class RemoteProvider<Req, Res> implements ComputeProvider<Req, Res> {
  readonly mode = "remote" as const;

  async compute(req: Req, opts?: { signal?: AbortSignal }): Promise<Res> {
    void req;
    void opts;
    throw new Error("RemoteProvider is disabled for Phase 1-5 static-first MVP.");
  }

  estimateCost(): ComputeCost {
    return "long";
  }
}

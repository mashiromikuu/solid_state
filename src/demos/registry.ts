import type { DemoRegistration } from "./schema";
import { definition as b1 } from "./b1-two-band";
import { definition as b2 } from "./b2-gap-closing";
import { definition as b3 } from "./b3-berry-curvature";
import { definition as b4 } from "./b4-chern-accumulator";
import { definition as b5 } from "./b5-bloch-wrapping";
import { definition as b6 } from "./b6-ribbon-spectrum";
import { definition as b7 } from "./b7-bulk-boundary";
import { definition as b8 } from "./b8-edge-wavefunction";

export const demoRegistry = [
  {
    id: b1.meta.id,
    definition: b1,
    datasets: [],
    loader: () => import("./b1-two-band")
  },
  {
    id: b2.meta.id,
    definition: b2,
    datasets: [],
    loader: () => import("./b2-gap-closing")
  },
  {
    id: b3.meta.id,
    definition: b3,
    datasets: [],
    loader: () => import("./b3-berry-curvature")
  },
  {
    id: b4.meta.id,
    definition: b4,
    datasets: [],
    loader: () => import("./b4-chern-accumulator")
  },
  {
    id: b5.meta.id,
    definition: b5,
    datasets: [],
    loader: () => import("./b5-bloch-wrapping")
  },
  {
    id: b6.meta.id,
    definition: b6,
    datasets: [],
    loader: () => import("./b6-ribbon-spectrum")
  },
  {
    id: b7.meta.id,
    definition: b7,
    datasets: [],
    loader: () => import("./b7-bulk-boundary")
  },
  {
    id: b8.meta.id,
    definition: b8,
    datasets: [],
    loader: () => import("./b8-edge-wavefunction")
  }
] satisfies DemoRegistration[];

export type DemoId = (typeof demoRegistry)[number]["id"];

export const demoIds = demoRegistry.map((demo) => demo.id);

export function getDemoRegistration(id: string): DemoRegistration | undefined {
  return demoRegistry.find((demo) => demo.id === id);
}

export function getDemoDefinition(id: string) {
  return getDemoRegistration(id)?.definition;
}

export async function loadDemoModule(id: string) {
  const registration = getDemoRegistration(id);
  return registration?.loader();
}

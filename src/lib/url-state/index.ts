export type UrlPrimitive = string | number | boolean;
export type UrlStateValue = UrlPrimitive | UrlPrimitive[];
export type UrlState = Record<string, UrlStateValue | undefined>;

function encodeValue(value: UrlStateValue): string {
  if (Array.isArray(value)) {
    return value.map((item) => encodeValue(item)).join(",");
  }

  if (typeof value === "boolean") {
    return value ? "1" : "0";
  }

  return String(value);
}

function parseValue(value: string): UrlStateValue {
  if (value.includes(",")) {
    return value.split(",").map(parseValue) as UrlPrimitive[];
  }

  if (value === "1") {
    return true;
  }

  if (value === "0") {
    return false;
  }

  const numeric = Number(value);
  if (Number.isFinite(numeric) && value.trim() !== "") {
    return numeric;
  }

  return value;
}

export function serializeUrlState(state: UrlState): string {
  const params = new URLSearchParams();

  Object.entries(state)
    .filter(([, value]) => value !== undefined)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([key, value]) => {
      params.set(key, encodeValue(value as UrlStateValue));
    });

  return params.toString();
}

export function parseUrlState(query: string | URLSearchParams): UrlState {
  const params = typeof query === "string" ? new URLSearchParams(query.startsWith("?") ? query.slice(1) : query) : query;
  const state: UrlState = {};

  params.forEach((value, key) => {
    state[key] = parseValue(value);
  });

  return state;
}

export function roundTripUrlState(state: UrlState): UrlState {
  return parseUrlState(serializeUrlState(state));
}

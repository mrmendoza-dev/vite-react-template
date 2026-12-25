import { treaty } from "@elysiajs/eden";
import type { App } from "@server/app";

/** Same origin by default. Vite proxies /api in development. */
const origin = import.meta.env.VITE_API_URL || window.location.origin;

/** Typed client for the routes in server/routes, e.g. `api.examples.get()`. */
export const { api } = treaty<App>(origin);

type ApiResult<T> =
  | { data: T; error: null }
  | { data: null; error: { status: unknown; value: unknown } };

/** Returns the data or throws, which is what TanStack Query expects. */
export const unwrap = async <T>(request: Promise<ApiResult<T>>): Promise<T> => {
  const { data, error } = await request;
  if (error) {
    const { value } = error;
    const message =
      value && typeof value === "object" && "message" in value
        ? String(value.message)
        : `Request failed (${error.status})`;
    throw new Error(message);
  }
  return data;
};

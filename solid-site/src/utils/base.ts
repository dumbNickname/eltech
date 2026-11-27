/** "" in production; a sub-path only if BASE_PATH is set for a test build (Vite `base` without the trailing slash). */
export const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

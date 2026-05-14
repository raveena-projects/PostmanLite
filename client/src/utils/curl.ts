import { ApiRequest } from "../types";

export const toCurl = (r: ApiRequest) => {
  const parts = [`curl -X ${r.method}`, `"${r.url}"`];
  Object.entries(r.headers || {}).forEach(([k, v]) => parts.push(`-H "${k}: ${v}"`));
  if (r.auth?.type === "bearer" && r.auth.token) parts.push(`-H "Authorization: Bearer ${r.auth.token}"`);
  if (r.body) parts.push(`--data '${r.body.replace(/'/g, "'\\''")}'`);
  return parts.join(" ");
};

export const fromCurl = (curl: string): Partial<ApiRequest> => {
  const method = (curl.match(/-X\s+(GET|POST|PUT|PATCH|DELETE)/i)?.[1] || "GET").toUpperCase() as ApiRequest["method"];
  const url = curl.match(/"(https?:\/\/[^\"]+)"|'(https?:\/\/[^\']+)'/)?.[1] || curl.match(/"(https?:\/\/[^\"]+)"|'(https?:\/\/[^\']+)'/)?.[2] || "";
  const headers: Record<string, string> = {};
  [...curl.matchAll(/-H\s+"([^:]+):\s*([^\"]+)"/g)].forEach((m) => { headers[m[1]] = m[2]; });
  const body = curl.match(/--data\s+'([^']*)'/)?.[1] || curl.match(/--data\s+"([^"]*)"/)?.[1] || "";
  return { method, url, headers, body };
};

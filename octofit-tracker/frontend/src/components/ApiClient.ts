export const getApiBase = (): string => {
  const codespace = import.meta.env.VITE_CODESPACE_NAME;
  const port = 8000;
  if (codespace && codespace !== 'undefined') {
    return `https://${codespace}-${port}.app.github.dev/api`;
  }
  return `http://localhost:${port}/api`;
}

export const fetchJson = async (path: string) => {
  const base = getApiBase();
  const url = `${base}/${path}`.replace(/\/\/+/, '/').replace(':/', '://');
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const body = await res.json();
  // support paginated { results: [] } or array responses
  if (Array.isArray(body)) return body;
  if (body && Array.isArray(body.results)) return body.results;
  // fallback: return body as array if possible
  return body;
}

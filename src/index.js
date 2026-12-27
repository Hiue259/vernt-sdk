/** Open developer preview. No account credentials or private APIs are used. */
export class HttpError extends Error {
  constructor(status) {
    super(`HTTP request failed (${status})`);
    this.name = 'HttpError';
    this.status = status;
  }
}

export function giftCollectionUrl(slug) {
  if (typeof slug !== 'string') throw new TypeError('Expected a collection slug');
  const normalized = slug.trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(normalized)) {
    throw new TypeError('Invalid collection slug');
  }
  return `https://vernt.app/explore/${normalized}`;
}

/** Read-only JSON transport for an explicitly selected, trusted HTTPS origin. */
export function createClient({baseUrl, fetchImpl = globalThis.fetch, timeoutMs = 10000} = {}) {
  const base = new URL(baseUrl);
  if (base.protocol !== 'https:' || base.username || base.password ||
      base.pathname !== '/' || base.search || base.hash) {
    throw new TypeError('baseUrl must be an HTTPS origin without credentials or path');
  }
  if (typeof fetchImpl !== 'function') throw new TypeError('Fetch is required');
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 30000) {
    throw new RangeError('timeoutMs must be between 1 and 30000');
  }
  return Object.freeze({
    async get(path, {query} = {}) {
      if (typeof path !== 'string' || !path.startsWith('/') ||
          path.startsWith('//') || /[\\\u0000-\u0020\u007f#?]/.test(path)) {
        throw new TypeError('Expected a same-origin absolute path without query or fragment');
      }
      const url = new URL(path, base.origin);
      if (url.origin !== base.origin) throw new TypeError('Cross-origin path rejected');
      if (query !== undefined) url.search = new URLSearchParams(query).toString();
      const response = await fetchImpl(url.toString(), {
        method: 'GET',
        headers: {Accept: 'application/json'},
        credentials: 'omit',
        redirect: 'error',
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (!response.ok) throw new HttpError(response.status);
      const type = response.headers.get('content-type')?.split(';')[0].trim();
      if (type !== 'application/json' && !type?.endsWith('+json')) {
        throw new TypeError('Expected a JSON response');
      }
      return response.json();
    }
  });
}

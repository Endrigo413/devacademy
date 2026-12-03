export class ApiError extends Error {
  constructor(message, status = 0, code = 'NETWORK_ERROR', details) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function api(path, options = {}) {
  const token = sessionStorage.getItem('devacademy.token');
  const headers = new Headers(options.headers || {});
  if (options.body !== undefined && !(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  let response;
  try {
    response = await fetch(`/api${path}`, {
      ...options,
      headers,
      body: options.body === undefined || options.body instanceof FormData
        ? options.body
        : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError('Não foi possível conectar à API. Verifique se o servidor está ativo.');
  }

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json() : await response.text();
  if (!response.ok) {
    const message = typeof payload === 'object' ? payload.error || payload.message : 'A solicitação não pôde ser concluída.';
    throw new ApiError(message || 'A solicitação não pôde ser concluída.', response.status, payload?.code, payload?.details);
  }
  return payload;
}

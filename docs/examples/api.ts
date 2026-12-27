import { reactive } from 'vue'

/** A request sent by an example, shown below its preview. */
export type ApiRequest = {
  body?: unknown
  method: 'GET' | 'POST' | 'PUT'
  path: string

  /** Undefined while the request is pending. */
  status?: number
}

/** Notifies the docs page of each request. */
export const watcher: { onRequest?: (request: ApiRequest) => void } = {}

const TAKEN = new Set([ 'ada', 'admin', 'notform' ])

/**
 * Simulates the server response to a request.
 * @param request The request.
 * @returns The status and body of the response.
 */
function answer(request: ApiRequest): { json: unknown, status: number } {
  const { body, method, path } = request

  if (path.startsWith('/usernames/')) {
    return { json: { isTaken: TAKEN.has(path.slice('/usernames/'.length)) }, status: 200 }
  }

  if (method === 'GET') {
    return { json: { bio: 'Writes about engines.', name: 'Ada Lovelace' }, status: 200 }
  }

  if (path === '/members' && TAKEN.has((body as { username: string }).username)) {
    return { json: { errors: { username: 'That username is taken.' } }, status: 422 }
  }

  return { json: body, status: method === 'POST' ? 201 : 200 }
}

async function send(method: ApiRequest['method'], path: string, body?: unknown): Promise<Response> {
  const request = reactive<ApiRequest>({ body, method, path })

  watcher.onRequest?.(request)

  await new Promise((resolve) => {
    setTimeout(resolve, 700)
  })

  const { json, status } = answer(request)

  request.status = status

  return Response.json(json, { status })
}

/** Mock API client used by the examples. No network request is made. */
export const api = {
  get: (path: string) => send('GET', path),
  post: (path: string, body: unknown) => send('POST', path, body),
  put: (path: string, body: unknown) => send('PUT', path, body),
}

import { reactive } from 'vue'

/** A request an example has sent. The page shows it under the example. */
export type ApiRequest = {
  body?: unknown
  method: 'GET' | 'POST' | 'PUT'
  path: string

  /** Missing until the answer arrives. */
  status?: number
}

/** Tells the page about each request, once it has one to show. */
export const watcher: { onRequest?: (request: ApiRequest) => void } = {}

const TAKEN = new Set([ 'ada', 'admin', 'notform' ])

/**
 * Answers a request the way a server would.
 * @param request The request.
 * @returns The status and the body of the answer.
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

/** Stands in for your own API in the examples. Nothing leaves the page. */
export const api = {
  get: (path: string) => send('GET', path),
  post: (path: string, body: unknown) => send('POST', path, body),
  put: (path: string, body: unknown) => send('PUT', path, body),
}

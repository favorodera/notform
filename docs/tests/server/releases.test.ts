import { describe, expect, it, vi } from 'vitest'
import { getReleases, toRelease } from '@/server/releases'

const entry = { date: '2026-01-02T00:00:00.000Z', id: 'v2.0.0', title: 'v2.0.0' }

describe('toRelease', () => {
  it('takes the notes apart and leaves email addresses out', () => {
    const content = '[compare changes](https://a.dev/b)\r\n\r\n### Fixes\r\n\r\n- ⚠️ New\r\n\r\n### ❤️ Contributors\r\n\r\n- Favour  Emeka <a@a.dev>\r\n- Bob <bob@a.dev>\r\n- Ada ([@ada](https://github.com/ada))\r\n'

    expect(toRelease({ ...entry, content })).toStrictEqual({
      contributors: [ { login: 'favorodera', name: 'Favour Emeka' }, { login: undefined, name: 'Bob' }, { login: 'ada', name: 'Ada' } ],
      date: entry.date,
      notes: '### Fixes\n\n- ⚠️ New',
      version: 'v2.0.0',
    })
  })

  it('points links to files at the repository', () => {
    const content = '[a](../CONTRIBUTING.md) [b](/docs/x.md) [c](https://a.dev/b) [d](#e)'

    expect(toRelease({ ...entry, content }).notes).toBe('[a](https://github.com/favorodera/notform/blob/main/CONTRIBUTING.md) [b](https://github.com/favorodera/notform/blob/main/docs/x.md) [c](https://a.dev/b) [d](#e)')
  })

  it('reads a release without notes', () => {
    expect(toRelease(entry)).toMatchObject({ contributors: [], notes: '' })
  })
})

describe('getReleases', () => {
  it('asks GitHub once for everyone, and again after a failure', async () => {
    const releases = [ { prerelease: true, tag_name: 'v2.0.0-alpha.0' }, { prerelease: false, tag_name: 'v1.0.0' } ]
      .map((release) => ({ ...release, published_at: '2026-01-02' }))
    const github = vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response('Rate limited', { status: 403 }))
      .mockResolvedValueOnce(Response.json(releases))

    await expect(getReleases()).rejects.toThrow('Rate limited')

    const [ first ] = await Promise.all([ getReleases(), getReleases() ])

    expect(first.map((release) => release.version)).toStrictEqual([ 'v1.0.0' ])
    expect(github).toHaveBeenCalledTimes(2)
  })
})

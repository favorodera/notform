import { describe, expect, it } from 'vitest'
import { headingText } from '@/utils/heading-text'

describe('headingText', () => {
  it('joins the parts of a heading with code in it', () => {
    expect(headingText('Set up')).toBe('Set up')
    expect(headingText([ 'Send it in ', { children: [ { children: [ 'onSubmit' ], type: 'code' } ], type: 'strong' } ])).toBe('Send it in onSubmit')
  })
})

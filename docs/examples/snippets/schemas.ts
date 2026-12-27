import { type } from 'arktype'
import { useForm } from 'notform'
import * as v from 'valibot'
import { z } from 'zod'

export function withArkType() {
  // #region arktype
  const form = useForm({
    initialValues: { email: '' },
    schema: type({ email: 'string.email' }),
  })
  // #endregion arktype

  return form
}

export function withValibot() {
  // #region valibot
  const form = useForm({
    initialValues: { email: '' },
    schema: v.object({ email: v.pipe(v.string(), v.email('Enter a valid email.')) }),
  })
  // #endregion valibot

  return form
}

export function withZod() {
  // #region zod
  const form = useForm({
    initialValues: { email: '' },
    schema: z.object({ email: z.email('Enter a valid email.') }),
  })
  // #endregion zod

  return form
}

import { z } from 'zod'

export const checkoutSchema = z.object({
  address: z.object({
    city: z.string().min(1, 'Enter a city.'),
    street: z.string().min(1, 'Enter a street.'),
  }),
  email: z.email('Enter a valid email.'),
})

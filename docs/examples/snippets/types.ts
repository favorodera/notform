import type { FieldInstance, InputPath, SchemaInput, SchemaOutput, UseFormInstance } from 'notform'
import { z } from 'zod'

// #region inferred
export const productSchema = z.object({
  name: z.string(),
  price: z.string().transform(Number),
})

/** What you save: { name: string, price: number } */
export type Product = SchemaOutput<typeof productSchema>

export type ProductForm = UseFormInstance<typeof productSchema>

/** What people type: { name: string, price: string } */
export type ProductInput = SchemaInput<typeof productSchema>

/** 'name' | 'price' */
export type ProductPath = InputPath<typeof productSchema>

/** What a component for text inputs takes. */
export type TextFieldProps = { field: FieldInstance<string>, label: string }
// #endregion inferred

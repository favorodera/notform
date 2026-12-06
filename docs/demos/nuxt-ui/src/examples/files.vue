<script setup lang="ts">
import { Field, Form, useForm } from 'notform'
import { z } from 'zod'
import { getFirstErrorMessage } from '@/utils/errors'

const toast = useToast()

const form = useForm({
  initialValues: { documents: undefined, photo: undefined },
  onSubmit(data) {
    toast.add({
      title: `You submitted a profile photo and ${data.documents?.length || 0} document(s).`,
    })
  },
  schema: z.object({
    documents: z.array(
      z.file()
        .max(2 * 1024 * 1024, 'The file is too large. Please choose a file smaller than 2MB.')
        .mime('application/pdf', 'Please upload a valid PDF document.'),
      'Please upload a document.',
    )
      .max(3, 'You can upload a maximum of 3 documents.'),
    photo: z.file('Please upload your profile photo.')
      .max(2 * 1024 * 1024, 'The image is too large. Please choose an image smaller than 2MB.')
      .mime(['image/jpeg', 'image/jpg', 'image/png', 'image/webp'], 'Please upload a valid image file (JPEG, PNG, JPG, or WebP).'),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="mx-auto flex flex-col gap-4 p-4 inline-full max-inline-md"
  >
    <Field
      v-slot="{ field }"
      :field="form.field('photo')"
    >
      <UFormField
        label="Profile Photo"
        description="JPG, JPEG, WebP or PNG. 2MB Max."
        :error="getFirstErrorMessage(field.errors)"
      >
        <UFileUpload
          v-model="field.model"
          accept="image/*"
          class="w-min"
          :disabled="form.isSubmitting"
          @update:model-value="field.events.onChange"
        />
      </UFormField>
    </Field>

    <Field
      v-slot="{ field }"
      :field="form.field('documents')"
    >
      <UFormField
        label="Documents"
        help="Maximum 3 PDF files. 2MB Max."
        :error="getFirstErrorMessage(field.errors)"
      >
        <UFileUpload
          v-model="field.model"
          accept="application/pdf"
          layout="list"
          class="min-h-48"
          multiple
          :disabled="form.isSubmitting"
          @update:model-value="field.events.onChange"
        />
      </UFormField>
    </Field>

    <div class="flex justify-end gap-2">
      <UButton
        type="reset"
        color="neutral"
        variant="outline"
        :disabled="form.isSubmitting"
      >
        Reset
      </UButton>

      <UButton
        type="submit"
        :disabled="form.isSubmitting"
      >
        Submit
      </UButton>
    </div>
  </Form>
</template>

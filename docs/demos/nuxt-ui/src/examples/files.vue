<script setup lang="ts">
import { Field, Form, useForm } from 'notform'
import { h } from 'vue'
import { z } from 'zod'
import { getFirstErrorMessage } from '@/utils/errors'

const toast = useToast()

const form = useForm({
  initialValues: { documents: undefined, photo: undefined },
  onSubmit(data) {
    const fileNames = [
      ...(data.documents ?? []).map((file) => {
        return file.name
      }),
      ...(data.photo ? [data.photo.name] : []),
    ]

    toast.add({
      description: h('pre', undefined, fileNames.join('\n')),
      title: 'You submitted the following files:',
    })
  },
  schema: z.object({
    documents: z.array(
      z.file('Choose a document')
        .max(2 * 1024 * 1024, 'Choose a document smaller than 2 MB.')
        .mime('application/pdf', 'Choose a PDF document.'),
      'Choose a document',
    )
      .max(3, 'You can upload a maximum of 3 documents.'),
    photo: z.file('Choose a profile photo.')
      .max(2 * 1024 * 1024, 'Choose an image smaller than 2 MB.')
      .mime(
        ['image/jpeg', 'image/png', 'image/webp'],
        'Choose a JPEG, PNG, or WebP image.',
      ),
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
        :error="getFirstErrorMessage(field.errors)"
      >
        <UFileUpload
          v-model="field.model"
          accept="image/*"
          class="inline-min"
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
        :error="getFirstErrorMessage(field.errors)"
      >
        <UFileUpload
          v-model="field.model"
          accept="application/pdf"
          layout="list"
          class="min-block-48"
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

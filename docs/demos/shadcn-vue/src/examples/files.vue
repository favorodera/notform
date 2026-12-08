<script setup lang="ts">
import { UploadIcon } from '@lucide/vue'
import { Form, Field as NotField, useForm } from 'notform'
import { h, shallowRef, useTemplateRef, watch } from 'vue'
import { toast } from 'vue-sonner'
import { z } from 'zod'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'

const form = useForm({
  initialValues: { photo: undefined },
  onSubmit(data) {
    const fileNames = [...(data.photo ? [data.photo.name] : [])]

    toast('You submitted the following files:', {
      description: h('pre', undefined, fileNames.join('\n')),
    })
  },
  schema: z.object({
    photo: z.file('Choose a profile photo.')
      .max(2 * 1024 * 1024, 'Choose an image smaller than 2 MB.')
      .mime(
        ['image/jpeg', 'image/png', 'image/webp'],
        'Choose a JPEG, PNG, or WebP image.',
      ),
  }),
})

const photoField = form.field('photo')
const photoInput = useTemplateRef('photoInput')
const previewUrl = shallowRef<string>()

watch(
  () => {
    return photoField.model
  },
  (file, _previous, onCleanup) => {
    if (!file) {
      previewUrl.value = undefined
      return
    }

    const url = URL.createObjectURL(file)
    previewUrl.value = url

    onCleanup(() => {
      return URL.revokeObjectURL(url)
    })
  },
)
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="mx-auto flex flex-col gap-4 p-4 inline-full max-inline-md"
  >
    <FieldGroup>
      <NotField
        v-slot="{ field }"
        :field="photoField"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Profile photo
          </FieldLabel>

          <div class="grid grid-cols-1">
            <Avatar
              class="
                cursor-pointer border-2 border-dashed transition-colors block-16
                inline-16

                hover:border-primary
              "
              @click="photoInput?.click()"
            >
              <AvatarImage
                v-if="previewUrl"
                :src="previewUrl"
                alt="Profile photo preview"
              />

              <AvatarFallback class="cursor-pointer">
                <UploadIcon />
              </AvatarFallback>
            </Avatar>

            <input
              :id="field.path"
              ref="photoInput"
              :key="form.resetCount"
              class="sr-only"
              :disabled="form.isSubmitting"
              type="file"
              :aria-invalid="!field.isValid"
              @blur="field.events.onBlur"
              @change="(event) => {
                const file = (event.target as HTMLInputElement).files?.[0]

                if (!file) {
                  return
                }

                field.model = file
                field.events.onChange()
              }"
            >
          </div>

          <FieldError
            v-if="!field.isValid"
            :errors="field.errors"
          />
        </Field>
      </NotField>

      <Field
        orientation="horizontal"
        class="justify-end"
      >
        <Button
          type="reset"
          variant="outline"
          :disabled="form.isSubmitting"
        >
          Reset
        </Button>

        <Button
          type="submit"
          :disabled="form.isSubmitting"
        >
          Submit
        </Button>
      </Field>
    </FieldGroup>
  </Form>
</template>

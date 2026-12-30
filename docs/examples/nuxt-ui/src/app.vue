<script setup lang="ts">
import { parseDate } from '@internationalized/date'
import { en_gb } from '@nuxt/ui/locale'
import { Field, Form, useForm } from 'notform'
import { z } from 'zod'

const toast = useToast()

const form = useForm({
  initialValues: {
    bio: '',
    channels: [],
    isPublic: false,
    name: '',
    photo: undefined,
    plan: '',
    role: '',
    startsOn: '',
    years: 0,
  },
  onSubmit(data) {
    toast.add({ description: `${data.name}, ${data.role}`, title: 'Profile created' })
  },
  schema: z.object({
    bio: z.string().max(80, 'Keep it under 80 characters.'),
    channels: z.array(z.string()).min(1, 'Pick at least one.'),
    isPublic: z.boolean(),
    name: z.string().min(1, 'Enter your name.'),
    photo: z.file('Choose a photo.').max(2_000_000, 'Choose a photo under 2 MB.'),
    plan: z.string().min(1, 'Pick a plan.'),
    role: z.string().min(1, 'Pick a role.'),
    startsOn: z.iso.date('Pick a date.'),
    years: z.number('Enter a number.').min(1, 'Enter at least one year.'),
  }),
})

// #region group-blur

// Triggers blur only when focus leaves the group, not when it moves within it.
function onGroupBlur(event: FocusEvent, onBlur: () => void) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    onBlur()
  }
}
// #endregion group-blur
</script>

<template>
  <UApp :locale="en_gb">
    <Form
      :form="form"
      class="
        mx-auto grid gap-5 p-6 max-inline-md

        sm:py-10
      "
    >
      <!-- #region text -->
      <Field
        v-slot="{ field }"
        :field="form.field('name')"
      >
        <UFormField
          label="Name"
          :error="field.errors[0]?.message"
        >
          <UInput
            v-model="field.model"
            autocomplete="name"
            class="inline-full"
            @blur="field.events.onBlur"
            @change="field.events.onChange"
            @update:model-value="field.events.onInput"
          />
        </UFormField>
      </Field>
      <!-- #endregion text -->

      <Field
        v-slot="{ field }"
        :field="form.field('bio')"
      >
        <UFormField
          label="Bio"
          :error="field.errors[0]?.message"
        >
          <UTextarea
            v-model="field.model"
            class="inline-full"
            @blur="field.events.onBlur"
            @change="field.events.onChange"
            @update:model-value="field.events.onInput"
          />
        </UFormField>
      </Field>

      <!-- #region select -->
      <Field
        v-slot="{ field }"
        :field="form.field('role')"
      >
        <UFormField
          label="Role"
          :error="field.errors[0]?.message"
        >
          <USelect
            v-model="field.model"
            :items="['Design', 'Engineering', 'Support']"
            placeholder="Pick a role"
            class="inline-full"
            @blur="field.events.onBlur"
            @update:model-value="field.events.onChange"
          />
        </UFormField>
      </Field>
      <!-- #endregion select -->

      <Field
        v-slot="{ field }"
        :field="form.field('years')"
      >
        <UFormField
          label="Years of experience"
          :error="field.errors[0]?.message"
        >
          <UInputNumber
            v-model="field.model"
            :min="0"
            class="inline-full"
            @blur="field.events.onBlur"
            @update:model-value="field.events.onChange"
          />
        </UFormField>
      </Field>

      <!-- #region date -->
      <Field
        v-slot="{ field }"
        :field="form.field('startsOn')"
      >
        <UFormField
          label="Start date"
          :error="field.errors[0]?.message"
        >
          <UInputDate
            :model-value="field.model ? parseDate(field.model) : undefined"
            class="inline-full"
            @blur="field.events.onBlur"
            @update:model-value="(date) => {
              field.model = date?.toString() ?? ''
              field.events.onChange()
            }"
          />
        </UFormField>
      </Field>
      <!-- #endregion date -->

      <!-- #region group -->
      <Field
        v-slot="{ field }"
        :field="form.field('channels')"
      >
        <UFormField :error="field.errors[0]?.message">
          <UCheckboxGroup
            v-model="field.model"
            legend="Send me news by"
            :items="['Email', 'Post']"
            @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
            @update:model-value="field.events.onChange"
          />
        </UFormField>
      </Field>
      <!-- #endregion group -->

      <Field
        v-slot="{ field }"
        :field="form.field('plan')"
      >
        <UFormField :error="field.errors[0]?.message">
          <URadioGroup
            v-model="field.model"
            legend="Plan"
            :items="['Free', 'Pro']"
            @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
            @update:model-value="field.events.onChange"
          />
        </UFormField>
      </Field>

      <!-- #region file -->
      <Field
        v-slot="{ field }"
        :field="form.field('photo')"
      >
        <UFormField
          label="Photo"
          :error="field.errors[0]?.message"
        >
          <UFileUpload
            v-model="field.model"
            accept="image/*"
            @update:model-value="field.events.onChange"
          />
        </UFormField>
      </Field>
      <!-- #endregion file -->

      <Field
        v-slot="{ field }"
        :field="form.field('isPublic')"
      >
        <USwitch
          v-model="field.model"
          label="Show my profile to everyone"
          @blur="field.events.onBlur"
          @update:model-value="field.events.onChange"
        />
      </Field>

      <UButton
        type="submit"
        block
        :loading="form.isSubmitting"
      >
        Create profile
      </UButton>
    </Form>
  </UApp>
</template>

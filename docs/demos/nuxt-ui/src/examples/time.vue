<script setup lang="ts">
import { type DateValue, getLocalTimeZone, parseDate, parseTime, today } from '@internationalized/date'
import { Field, Form, useForm } from 'notform'
import { computed, h } from 'vue'
import { z } from 'zod'
import { getFirstErrorMessage } from '@/utils/errors'

const toast = useToast()

/*
 * The form holds plain ISO strings, which is what the schema validates.
 * CalendarDate / Time only exist at the UI boundary (the bindings below).
 */
const form = useForm({
  initialValues: {
    dateOfBirth: '2000-02-06',
    timeOfBirth: '08:30:00',
  },
  onSubmit(data) {
    toast.add({
      description: h('pre', JSON.stringify(data, undefined, 2)),
      title: 'You submitted the following values:',
    })
  },
  schema: z.object({
    dateOfBirth: z.iso
      .date('Date of birth must be a valid ISO date.')
      .refine(
        (dateOfBirth) => {
          // ISO dates sort lexicographically, so comparing strings is enough
          return dateOfBirth <= today(getLocalTimeZone()).subtract({ years: 18 })
            .toString()
        },
        'You must be at least 18 years old.',
      ),
    // Time#toString() gives "HH:mm:ss", which z.iso.time() accepts
    timeOfBirth: z.iso.time('Time of birth must be a valid ISO time.'),
  }),
})

const dateOfBirthField = form.field('dateOfBirth')

/*
 * You can bind the date inline, exactly like the time field below
 * (:model-value + @update:model-value). This computed only exists so the
 * date input and the calendar popover share one conversion instead of
 * repeating it in both.
 */
const dateOfBirthCalendarDate = computed<DateValue | null | undefined>({
  get: () => {
    return dateOfBirthField.model ? parseDate(dateOfBirthField.model) : undefined
  },
  set: (date) => {
    dateOfBirthField.model = date?.toString() ?? ''

    dateOfBirthField.events.onChange()
  },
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
      :field="dateOfBirthField"
    >
      <UFormField
        label="Date of Birth"
        :error="getFirstErrorMessage(field.errors)"
      >
        <UInputDate
          v-model="dateOfBirthCalendarDate"
          :disabled="form.isSubmitting"
          class="inline-full"
          @blur="field.events.onBlur"
        >
          <template #trailing>
            <UPopover>
              <UButton
                color="neutral"
                variant="link"
                size="sm"
                icon="lucide:calendar"
                aria-label="Select a date"
                class="px-0"
              />

              <template #content>
                <UCalendar
                  v-model="dateOfBirthCalendarDate"
                  size="sm"
                  :fixed-weeks="false"
                />
              </template>
            </UPopover>
          </template>
        </UInputDate>
      </UFormField>
    </Field>

    <!--
      Time field: bound inline, no computed needed.
      ISO string -> Time for the UI (parseTime), Time -> ISO string back into the form (toString).
      The date field can be bound the same way, with parseDate instead of parseTime.
    -->
    <Field
      v-slot="{ field }"
      :field="form.field('timeOfBirth')"
    >
      <UFormField
        label="Time of Birth"
        :error="getFirstErrorMessage(field.errors)"
      >
        <UInputTime
          :model-value="field.model ? parseTime(field.model) : undefined"
          :disabled="form.isSubmitting"
          class="inline-full"
          @update:model-value="(time) => {
            field.model = time?.toString() ?? ''

            field.events.onChange()
          }"
          @blur="field.events.onBlur"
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

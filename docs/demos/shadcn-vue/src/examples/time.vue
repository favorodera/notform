<script setup lang="ts">
import { getLocalTimeZone, parseDate, today } from '@internationalized/date'
import { CalendarIcon } from '@lucide/vue'
import { Form, Field as NotField, useForm } from 'notform'
import { h } from 'vue'
import { toast } from 'vue-sonner'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

const form = useForm({
  initialValues: { dateOfBirth: '2000-02-06' },
  onSubmit(data) {
    toast('You submitted the following values:', {
      description: h('pre', JSON.stringify(data, undefined, 2)),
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

  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="mx-auto flex flex-col gap-4 p-4 inline-full max-inline-md"
  >
    <FieldGroup>
      <!--
        Date field: bound inline.
        ISO string -> Date for the UI (parseDate), Date -> ISO string back into the form (toString).
      -->
      <NotField
        v-slot="{ field }"
        :field="form.field('dateOfBirth')"
      >
        <Field :data-invalid="!field.isValid">
          <FieldLabel :for="field.path">
            Date of Birth
          </FieldLabel>

          <Popover v-slot="{ close: closePopover }">
            <!-- The trigger owns focus, the ID, and blur handling. -->
            <PopoverTrigger as-child>
              <Button
                :id="field.path"
                variant="outline"
                :disabled="form.isSubmitting"
                :aria-invalid="!field.isValid"
                :class="cn(
                  'justify-start text-start font-normal inline-full',
                  !field.model && 'text-muted-foreground',
                )"
                @blur="field.events.onBlur"
              >
                <CalendarIcon class="me-2 block-4 inline-4" />
                {{ field.model ? parseDate(field.model).toString() : "Pick a date" }}
              </Button>
            </PopoverTrigger>

            <PopoverContent class="p-0 inline-auto">
              <Calendar
                :model-value="field.model ? parseDate(field.model) : undefined"
                layout="month-and-year"
                initial-focus
                @update:model-value="(date) => {
                  field.model = date?.toString() ?? ''

                  field.events.onChange()
                  closePopover()
                }"
              />
            </PopoverContent>
          </Popover>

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

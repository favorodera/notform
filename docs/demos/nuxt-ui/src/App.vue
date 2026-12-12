<script setup lang="ts">
import {
  type DateValue,
  getLocalTimeZone,
  now,
  parseDate,
  parseTime,
  Time,
  today,
} from '@internationalized/date'
import { en_gb } from '@nuxt/ui/locale'
import { ArrayField, Field, Form, useForm, type ValidationIssue } from 'notform'
import { computed, h } from 'vue'
import { z } from 'zod'

const toast = useToast()

function getFirstErrorMessage(errors?: ValidationIssue[]) {
  return errors?.[0]?.message
}

/*
 * `focusout` bubbles, `blur` doesn't. UCheckboxGroup and URadioGroup emit no
 * `blur` of their own, so they report it once, when focus has left the whole
 * group. UInputDate and UInputTime already do this internally.
 */
function onGroupBlur(event: FocusEvent, onBlur: () => void) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    onBlur()
  }
}

const timeZone = getLocalTimeZone()
const currentDate = today(timeZone)
const currentDateTime = now(timeZone)

const languages = [
  { label: 'English', value: 'en' },
  { label: 'Spanish', value: 'es' },
  { label: 'French', value: 'fr' },
]

const plans = [
  {
    description: 'Free for personal projects and light usage.',
    label: 'Starter',
    value: 'starter',
  },
  {
    description: 'Higher limits, priority support and team sharing.',
    label: 'Pro',
    value: 'pro',
  },
]

const notificationChannels = [
  {
    description: 'Weekly summaries and account alerts.',
    label: 'Email',
    value: 'email',
  },
  {
    description: 'Instant updates on your phone or browser.',
    label: 'Push notifications',
    value: 'push',
  },
  {
    description: 'Security alerts and urgent notices only.',
    label: 'SMS',
    value: 'sms',
  },
]

const form = useForm({
  initialValues: {
    acceptedTerms: false,
    availableFrom: currentDate.toString(),
    bio: '',
    digestTime: new Time(currentDateTime.hour, currentDateTime.minute).toString(),
    emails: [ { address: '' }, { address: '' } ],
    fullName: '',
    language: '',
    notificationChannels: [],
    photo: undefined,
    plan: '',
    twoFactor: false,
    yearsOfExperience: 0,
  },
  onSubmit(data) {
    toast.add({
      description: h('pre', JSON.stringify({
        ...data,
        photo: data.photo.name,
      }, undefined, 2)),
      title: 'Profile created',
    })
  },
  schema: z.object({
    acceptedTerms: z.boolean().refine((value) => value === true, 'Accept the terms to create your profile.'),
    availableFrom: z.iso.date('Pick the date you can start.')
      .refine(
        (value) => value >= today(getLocalTimeZone()).toString(),
        'Choose today or a later date.',
      ),
    bio: z.string()
      .min(20, 'Write at least 20 characters so people know who you are.')
      .max(160, 'Keep your bio to 160 characters or fewer.'),
    digestTime: z.iso.time('Pick a time for your daily digest.'),
    emails: z
      .array(z.object({ address: z.email('Enter a valid email address.') }))
      .min(2, 'Add at least two emails so you can recover your account.')
      .max(5, 'You can add up to 5 email addresses.'),
    fullName: z.string().min(2, 'Enter your full name.'),
    language: z.string().min(1, 'Select your preferred language.'),
    notificationChannels: z.array(z.string()).min(1, 'Choose at least one way to be notified.'),
    photo: z.file('Upload a profile photo.')
      .max(2 * 1024 * 1024, 'Choose an image smaller than 2 MB.')
      .mime(
        [ 'image/jpeg', 'image/png', 'image/webp' ],
        'Upload a JPEG, PNG or WebP image.',
      ),
    plan: z.string().min(1, 'Select a plan to continue.'),
    twoFactor: z.boolean().refine((value) => value === true, 'Turn on two-factor authentication to publish your profile.'),
    yearsOfExperience: z.number('Enter your years of experience as a number.')
      .min(0, 'Years of experience can’t be negative.')
      .max(50, 'Enter 50 years or fewer.'),
  }),
})

/*
 * You can bind the date inline, exactly like the time field
 * (:model-value + @update:model-value). This computed only exists so the
 * date input and the calendar popover share one conversion instead of
 * repeating it in both.
 */
const availableFromField = form.field('availableFrom')
const availableFromCalendarDate = computed<DateValue | null | undefined>({
  get: () => (availableFromField.model ? parseDate(availableFromField.model) : undefined),
  set: (date) => {
    availableFromField.model = date?.toString() ?? ''
    availableFromField.events.onChange()
  },
})
</script>

<template>
  <UApp :locale="en_gb">
    <Form
      :form="form"
      novalidate
      class="mx-auto grid grid-cols-1 gap-4 p-4 inline-full max-inline-md"
    >
      <Field
        v-slot="{ field }"
        :field="form.field('photo')"
      >
        <UFormField
          label="Profile photo"
          description="Shown on your public profile. JPEG, PNG or WebP, up to 2 MB."
          :error="getFirstErrorMessage(field.errors)"
        >
          <!-- `accept` narrows the picker. The schema still decides what is valid. -->
          <UFileUpload
            v-model="field.model"
            accept="image/jpeg,image/png,image/webp"
            class="inline-min"
            :disabled="form.isSubmitting"
            @update:model-value="field.events.onChange"
          />
        </UFormField>
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('fullName')"
      >
        <UFormField
          label="Full name"
          :error="getFirstErrorMessage(field.errors)"
        >
          <UInput
            v-model="field.model"
            autocomplete="name"
            placeholder="Alex Morgan"
            :disabled="form.isSubmitting"
            class="inline-full"
            @update:model-value="field.events.onInput"
            @blur="field.events.onBlur"
          />
        </UFormField>
      </Field>

      <ArrayField
        v-slot="{ arrayField }"
        :array-field="form.arrayField('emails')"
      >
        <UFormField
          label="Email addresses"
          description="The first address is your primary email. Add a backup for account recovery."
          :error="getFirstErrorMessage(arrayField.errors)"
        >
          <div class="space-y-3">
            <Field
              v-for="item in arrayField.items"
              :key="item.id"
              v-slot="{ field }"
              :field="item.field('address')"
            >
              <UFormField
                :error="getFirstErrorMessage(field.errors)"
              >
                <!-- No visible label here, so the input is named with aria-label. -->
                <UInput
                  v-model="field.model"
                  :aria-label="`Email address ${item.index + 1}`"
                  autocomplete="email"
                  class="inline-full"
                  :placeholder="item.index === 0 ? 'you@example.com' : 'backup@example.com'"
                  :disabled="form.isSubmitting"
                  type="email"
                  @update:model-value="field.events.onInput"
                  @blur="field.events.onBlur"
                >
                  <template
                    v-if="arrayField.items.length > 1"
                    #trailing
                  >
                    <UButton
                      aria-label="Move up"
                      color="neutral"
                      :disabled="item.index === 0 || form.isSubmitting"
                      icon="lucide:chevron-up"
                      size="xs"
                      type="button"
                      variant="ghost"
                      @click="arrayField.move(item.index, item.index - 1)"
                    />

                    <UButton
                      aria-label="Move down"
                      color="neutral"
                      :disabled="item.index === arrayField.items.length - 1 || form.isSubmitting"
                      icon="lucide:chevron-down"
                      size="xs"
                      type="button"
                      variant="ghost"
                      @click="arrayField.move(item.index, item.index + 1)"
                    />

                    <UButton
                      aria-label="Remove"
                      color="neutral"
                      :disabled="form.isSubmitting"
                      icon="lucide:x"
                      size="xs"
                      type="button"
                      variant="ghost"
                      @click="arrayField.remove(item.index)"
                    />
                  </template>
                </UInput>
              </UFormField>
            </Field>

            <UButton
              block
              color="neutral"
              :disabled="arrayField.items.length >= 5 || form.isSubmitting"
              size="sm"
              type="button"
              variant="outline"
              @click="arrayField.append({ address: '' })"
            >
              Add another email
            </UButton>
          </div>
        </UFormField>
      </ArrayField>

      <Field
        v-slot="{ field }"
        :field="form.field('bio')"
      >
        <UFormField
          label="Bio"
          :hint="`${field.model?.length ?? 0}/160`"
          :error="getFirstErrorMessage(field.errors)"
        >
          <UTextarea
            v-model="field.model"
            :disabled="form.isSubmitting"
            class="inline-full"
            placeholder="Frontend engineer who loves building fast, accessible web apps. Open to freelance and contract work."
            :rows="4"
            @update:model-value="field.events.onInput"
            @blur="field.events.onBlur"
          />
        </UFormField>
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('yearsOfExperience')"
      >
        <UFormField
          label="Years of experience"
          :error="getFirstErrorMessage(field.errors)"
        >
          <UInputNumber
            v-model="field.model"
            :disabled="form.isSubmitting"
            class="inline-full"
            placeholder="How long have you worked in your field?"
            @update:model-value="field.events.onChange"
            @blur="field.events.onBlur"
          />
        </UFormField>
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('language')"
      >
        <UFormField
          label="Preferred language"
          description="Used for the app, emails and support."
          :error="getFirstErrorMessage(field.errors)"
        >
          <USelect
            v-model="field.model"
            :disabled="form.isSubmitting"
            class="inline-full"
            :items="languages"
            placeholder="Select a language"
            @update:model-value="field.events.onChange"
            @blur="field.events.onBlur"
          />
        </UFormField>
      </Field>

      <Field
        v-slot="{ field }"
        :field="availableFromField"
      >
        <UFormField
          label="Available from"
          description="The earliest date you can start a new project."
          :error="getFirstErrorMessage(field.errors)"
        >
          <UInputDate
            v-model="availableFromCalendarDate"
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
                  aria-label="Pick a start date"
                  class="px-0"
                />

                <template #content>
                  <UCalendar
                    v-model="availableFromCalendarDate"
                    :min-value="currentDate"
                    :fixed-weeks="false"
                  />
                </template>
              </UPopover>
            </template>
          </UInputDate>
        </UFormField>
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('digestTime')"
      >
        <UFormField
          label="Daily digest time"
          description="We’ll send your daily activity summary at this time."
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

      <Field
        v-slot="{ field }"
        :field="form.field('notificationChannels')"
      >
        <UFormField :error="getFirstErrorMessage(field.errors)">
          <UCheckboxGroup
            v-model="field.model"
            :disabled="form.isSubmitting"
            legend="How should we notify you?"
            :items="notificationChannels"
            @update:model-value="field.events.onChange"
            @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
          />
        </UFormField>
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('plan')"
      >
        <UFormField :error="getFirstErrorMessage(field.errors)">
          <URadioGroup
            v-model="field.model"
            indicator="end"
            legend="Choose your plan"
            :items="plans"
            :disabled="form.isSubmitting"
            variant="card"
            @update:model-value="field.events.onChange"
            @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
          />
        </UFormField>
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('twoFactor')"
      >
        <UFormField
          label="Two-factor authentication"
          :error="getFirstErrorMessage(field.errors)"
        >
          <USwitch
            v-model="field.model"
            label="Require a verification code when signing in"
            description="Adds a second step to protect your account."
            :disabled="form.isSubmitting"
            @update:model-value="field.events.onChange"
            @blur="field.events.onBlur"
          />
        </UFormField>
      </Field>

      <Field
        v-slot="{ field }"
        :field="form.field('acceptedTerms')"
      >
        <UFormField
          label="Terms and privacy"
          :error="getFirstErrorMessage(field.errors)"
        >
          <UCheckbox
            v-model="field.model"
            :disabled="form.isSubmitting"
            label="I agree to the Terms of Service and Privacy Policy"
            @update:model-value="field.events.onChange"
            @blur="field.events.onBlur"
          />
        </UFormField>
      </Field>

      <div class="flex justify-between gap-2">
        <UButton
          type="reset"
          color="neutral"
          block
          variant="outline"
          :disabled="form.isSubmitting"
        >
          Reset
        </UButton>

        <UButton
          type="submit"
          block
          :disabled="form.isSubmitting"
        >
          Create profile
        </UButton>
      </div>
    </Form>
  </UApp>
</template>

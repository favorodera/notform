<script setup lang="ts">
import {
  DateFormatter,
  getLocalTimeZone,
  now,
  parseDate,
  Time,
  today,
} from '@internationalized/date'
import { Form, useForm } from 'notform'
import {
  Toast,
  ConfigProvider
} from 'reka-ui/namespaced'

import { ref, shallowRef, useTemplateRef, watch } from 'vue'
import { z } from 'zod'

const toastOpenModel = ref(false)

const submittedDataHolder = shallowRef<unknown>()

const dateLocale = 'en-GB'

const timeZone = getLocalTimeZone()
const currentDate = today(timeZone)
const currentDateTime = now(timeZone)

const dateFormatter = new DateFormatter(dateLocale, {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

function formatDate(value: string) {
  return dateFormatter.format(parseDate(value).toDate(timeZone))
}

const languages = [
  { label: 'English', value: 'en' },
  { label: 'Spanish', value: 'es' },
  { label: 'French', value: 'fr' },
]

const plans = [
  { description: 'Free for personal projects and light usage.', label: 'Starter', value: 'starter' },
  { description: 'Higher limits, priority support and team sharing.', label: 'Pro', value: 'pro' },
]

const notificationChannels = [
  { description: 'Weekly summaries and account alerts.', label: 'Email', value: 'email' },
  { description: 'Instant updates on your phone or browser.', label: 'Push notifications', value: 'push' },
  { description: 'Security alerts and urgent notices only.', label: 'SMS', value: 'sms' },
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
    submittedDataHolder.value = {
      ...data,
      photo: data.photo.name,
    }

    toastOpenModel.value = true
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

// The file input is the picker; the Avatar is the preview of what was picked.
const photoField = form.field('photo')
const photoInputRef = useTemplateRef('photoInputRef')

// Object URL for the thumbnail, revoked whenever the file changes or the component unmounts.
const photoPreviewUrl = ref<string>()

watch(
  () => photoField.model,
  (file, _previous, onCleanup) => {
    if (!file) {
      photoPreviewUrl.value = undefined
      return
    }

    const url = URL.createObjectURL(file)

    photoPreviewUrl.value = url
    onCleanup(() => URL.revokeObjectURL(url))
  },
  { immediate: true },
)
</script>

<template>
  <ConfigProvider :locale="dateLocale">
    <Toast.Provider>
      <div class="block-full inline-full">
        <Form
          :form="form"
          novalidate
          class="mx-auto flex flex-col gap-4 p-4 inline-full max-inline-md"
        >
          <div class="actions">
            <button
              type="reset"
              :disabled="form.isSubmitting"
              class="button"
            >
              Reset
            </button>

            <button
              type="submit"
              class="button button-primary"
              :disabled="form.isSubmitting"
            >
              Create profile
            </button>
          </div>
        </Form>

        <Toast.Root
          v-model:open="toastOpenModel"
        >
          <Toast.Title>
            Profile created
          </Toast.Title>

          <Toast.Description>
            <pre>
          {{ JSON.stringify(submittedDataHolder, undefined, 2) }}
        </pre>
          </Toast.Description>
        </Toast.Root>
      </div>
    </Toast.Provider>
  </ConfigProvider>
</template>

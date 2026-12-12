<script setup lang="ts">
import {
  getLocalTimeZone,
  now,
  parseDate,
  parseTime,
  Time,
  today,
} from '@internationalized/date'
import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  MinusIcon,
  PlusIcon,
  UploadIcon,
  XIcon,
} from '@lucide/vue'
import { ArrayField, Field, Form, useForm, type ValidationIssue } from 'notform'
import {
  AvatarFallback,
  AvatarImage,
  AvatarRoot,
  CheckboxGroupRoot,
  CheckboxIndicator,
  CheckboxRoot,
  ConfigProvider,
  DatePickerCalendar,
  DatePickerCell,
  DatePickerCellTrigger,
  DatePickerContent,
  DatePickerField,
  DatePickerGrid,
  DatePickerGridBody,
  DatePickerGridHead,
  DatePickerGridRow,
  DatePickerHeadCell,
  DatePickerHeader,
  DatePickerHeading,
  DatePickerInput,
  DatePickerNext,
  DatePickerPrev,
  DatePickerRoot,
  DatePickerTrigger,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldRoot,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldRoot,
  RadioGroupIndicator,
  RadioGroupItem,
  RadioGroupRoot,
  SelectContent,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
  SwitchRoot,
  SwitchThumb,
  TimeFieldInput,
  TimeFieldRoot,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastRoot,
  ToastTitle,
  ToastViewport,
} from 'reka-ui'

import { ref, shallowRef, useTemplateRef, watch } from 'vue'
import { z } from 'zod'

/*
 * `NumberFieldRoot`, `SwitchRoot`, `TimeFieldRoot` and `RadioGroupRoot` don't
 * join the surrounding `FieldRoot`, so they never see the ids of its
 * `FieldDescription` and `FieldError`. Give those two an explicit id
 * (`<path>-description`, `<path>-error`) and list them here. The error id is
 * only listed while the error is on screen, because `FieldError` unmounts
 * when the field is valid.
 */
function getDescribedBy(path: string, { hasDescription = false, isInvalid = false } = {}) {
  const ids: string[] = []

  if (hasDescription) {
    ids.push(`${path}-description`)
  }

  if (isInvalid) {
    ids.push(`${path}-error`)
  }

  return ids.length > 0 ? ids.join(' ') : undefined
}

function getFirstErrorMessage(errors?: ValidationIssue[]) {
  return errors?.[0]?.message
}

/*
 * `focusout` bubbles, `blur` doesn't. A control made of several focusable
 * parts (date segments plus a trigger, a group of checkboxes) reports blur
 * once, when focus has left the whole group.
 */
function onGroupBlur(event: FocusEvent, onBlur: () => void) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    onBlur()
  }
}

const toastOpenModel = ref(false)

const submittedDataHolder = shallowRef<unknown>()

const dateLocale = 'en-GB'

const timeZone = getLocalTimeZone()
const currentDate = today(timeZone)
const currentDateTime = now(timeZone)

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
    <ToastProvider>
      <div class="block-full inline-full">
        <Form
          :form="form"
          novalidate
          class="stack"
        >
          <Field
            v-slot="{ field }"
            :field="photoField"
          >
            <FieldRoot
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <FieldLabel>
                Profile photo
              </FieldLabel>

              <FieldDescription class="description">
                Shown on your public profile. JPEG, PNG or WebP, up to 2 MB.
              </FieldDescription>

              <!--
                Mouse users click the preview. Keyboard users tab to the
                visually hidden input right after it, which lights the preview up.
              -->
              <AvatarRoot
                class="avatar"
                @click="photoInputRef?.$el.click()"
              >
                <AvatarImage
                  :src="photoPreviewUrl ?? ''"
                  alt="Preview of the selected profile photo"
                  class="avatar-image"
                />

                <AvatarFallback>
                  <UploadIcon />
                </AvatarFallback>
              </AvatarRoot>

              <FieldControl
                ref="photoInputRef"
                :key="form.resetCount"
                type="file"
                class="sr-only"
                :disabled="form.isSubmitting"
                @blur="field.events.onBlur"
                @change="(event: Event) => {
                  field.model = (event.target as HTMLInputElement).files?.[0] as File
                  field.events.onChange()
                }"
              />

              <FieldError class="error">
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <Field
            v-slot="{ field }"
            :field="form.field('fullName')"
          >
            <FieldRoot
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <FieldLabel>
                Full name
              </FieldLabel>

              <FieldControl
                v-model="field.model"
                class="control"
                autocomplete="name"
                placeholder="Alex Morgan"
                :disabled="form.isSubmitting"
                @update:model-value="field.events.onInput"
                @blur="field.events.onBlur"
              />

              <FieldError class="error">
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <ArrayField
            v-slot="{ arrayField }"
            :array-field="form.arrayField('emails')"
          >
            <!-- An array has no FieldRoot, so the fieldset is linked to its description and error by hand. -->
            <fieldset
              class="field"
              :aria-describedby="getDescribedBy(arrayField.path, { hasDescription: true, isInvalid: !arrayField.isValid })"
            >
              <legend>
                Email addresses
              </legend>

              <p
                id="emails-description"
                class="description"
              >
                The first address is your primary email. Add a backup for account recovery.
              </p>

              <div class="group">
                <Field
                  v-for="item in arrayField.items"
                  :key="item.id"
                  v-slot="{ field }"
                  :field="item.field('address')"
                >
                  <FieldRoot
                    class="field"
                    :name="field.path"
                    :invalid="!field.isValid"
                    :dirty="field.isDirty"
                    :touched="field.isTouched"
                  >
                    <FieldLabel class="sr-only">
                      Email address {{ item.index + 1 }}
                    </FieldLabel>

                    <div class="control control-flush">
                      <FieldControl
                        v-model="field.model"
                        class="control-input"
                        autocomplete="email"
                        type="email"
                        :placeholder="item.index === 0 ? 'you@example.com' : 'backup@example.com'"
                        :disabled="form.isSubmitting"
                        @update:model-value="field.events.onInput"
                        @blur="field.events.onBlur"
                      />

                      <template v-if="arrayField.items.length > 1">
                        <button
                          type="button"
                          class="icon-button"
                          aria-label="Move up"
                          :disabled="item.index === 0 || form.isSubmitting"
                          @click="arrayField.move(item.index, item.index - 1)"
                        >
                          <ChevronUpIcon />
                        </button>

                        <button
                          type="button"
                          class="icon-button"
                          aria-label="Move down"
                          :disabled="item.index === arrayField.items.length - 1 || form.isSubmitting"
                          @click="arrayField.move(item.index, item.index + 1)"
                        >
                          <ChevronDownIcon />
                        </button>

                        <button
                          type="button"
                          class="icon-button"
                          aria-label="Remove"
                          :disabled="form.isSubmitting"
                          @click="arrayField.remove(item.index)"
                        >
                          <XIcon />
                        </button>
                      </template>
                    </div>

                    <FieldError class="error">
                      {{ getFirstErrorMessage(field.errors) }}
                    </FieldError>
                  </FieldRoot>
                </Field>

                <p
                  v-if="!arrayField.isValid"
                  :id="`${arrayField.path}-error`"
                  class="error"
                >
                  {{ getFirstErrorMessage(arrayField.errors) }}
                </p>

                <button
                  type="button"
                  class="button"
                  :disabled="arrayField.items.length >= 5 || form.isSubmitting"
                  @click="arrayField.append({ address: '' })"
                >
                  Add another email
                </button>
              </div>
            </fieldset>
          </ArrayField>

          <Field
            v-slot="{ field }"
            :field="form.field('bio')"
          >
            <FieldRoot
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <div class="field-header">
                <FieldLabel>
                  Bio
                </FieldLabel>

                <span class="description">
                  {{ field.model?.length ?? 0 }}/160
                </span>
              </div>

              <FieldControl
                v-model="field.model"
                as="textarea"
                class="control control-textarea"
                placeholder="Frontend engineer who loves building fast, accessible web apps. Open to freelance and contract work."
                :rows="4"
                :disabled="form.isSubmitting"
                @update:model-value="field.events.onInput"
                @blur="field.events.onBlur"
              />

              <FieldError class="error">
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <Field
            v-slot="{ field }"
            :field="form.field('yearsOfExperience')"
          >
            <FieldRoot
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <FieldLabel :for="field.path">
                Years of experience
              </FieldLabel>

              <NumberFieldRoot
                :id="field.path"
                v-model="field.model"
                class="control control-flush"
                :disabled="form.isSubmitting"
                @update:model-value="field.events.onChange"
              >
                <NumberFieldDecrement class="icon-button">
                  <MinusIcon />
                </NumberFieldDecrement>

                <NumberFieldInput
                  class="control-input control-input-centered"
                  :aria-invalid="!field.isValid"
                  :aria-describedby="getDescribedBy(field.path, { isInvalid: !field.isValid })"
                  @blur="field.events.onBlur"
                />

                <NumberFieldIncrement class="icon-button">
                  <PlusIcon />
                </NumberFieldIncrement>
              </NumberFieldRoot>

              <FieldError
                :id="`${field.path}-error`"
                class="error"
              >
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <Field
            v-slot="{ field }"
            :field="form.field('language')"
          >
            <FieldRoot
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <FieldLabel
                as="div"
                :native-label="false"
              >
                Preferred language
              </FieldLabel>

              <FieldDescription class="description">
                Used for the app, emails and support.
              </FieldDescription>

              <SelectRoot
                v-model="field.model"
                :disabled="form.isSubmitting"
                @update:model-value="field.events.onChange"
              >
                <SelectTrigger
                  class="control trigger"
                  @blur="field.events.onBlur"
                >
                  <SelectValue placeholder="Select a language" />

                  <SelectIcon>
                    <ChevronDownIcon />
                  </SelectIcon>
                </SelectTrigger>

                <SelectPortal>
                  <SelectContent
                    class="popover"
                    position="popper"
                    :side-offset="4"
                  >
                    <SelectViewport class="viewport">
                      <SelectItem
                        v-for="language in languages"
                        :key="language.value"
                        :value="language.value"
                        class="option"
                      >
                        <SelectItemText>
                          {{ language.label }}
                        </SelectItemText>

                        <SelectItemIndicator>
                          <CheckIcon />
                        </SelectItemIndicator>
                      </SelectItem>
                    </SelectViewport>
                  </SelectContent>
                </SelectPortal>
              </SelectRoot>

              <FieldError class="error">
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <Field
            v-slot="{ field }"
            :field="form.field('availableFrom')"
          >
            <FieldRoot
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <FieldLabel
                as="div"
                :native-label="false"
              >
                Available from
              </FieldLabel>

              <FieldDescription class="description">
                The earliest date you can start a new project.
              </FieldDescription>

              <DatePickerRoot
                close-on-select
                :model-value="field.model ? parseDate(field.model) : undefined"
                :min-value="currentDate"
                :disabled="form.isSubmitting"
                @update:model-value="(date) => {
                  field.model = date?.toString() ?? ''
                  field.events.onChange()
                }"
              >
                <DatePickerField
                  v-slot="{ segments }"
                  class="control"
                  @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
                >
                  <template
                    v-for="item in segments"
                    :key="item.part"
                  >
                    <DatePickerInput
                      :part="item.part"
                      class="segment"
                    >
                      {{ item.value }}
                    </DatePickerInput>
                  </template>

                  <DatePickerTrigger
                    class="icon-button ms-auto"
                    aria-label="Pick a start date"
                  >
                    <CalendarIcon />
                  </DatePickerTrigger>
                </DatePickerField>

                <DatePickerContent
                  class="calendar popover"
                  :side-offset="4"
                >
                  <DatePickerCalendar v-slot="{ weekDays, grid }">
                    <DatePickerHeader class="calendar-header">
                      <DatePickerPrev class="icon-button">
                        <ChevronLeftIcon />
                      </DatePickerPrev>

                      <DatePickerHeading class="calendar-heading" />

                      <DatePickerNext class="icon-button">
                        <ChevronRightIcon />
                      </DatePickerNext>
                    </DatePickerHeader>

                    <DatePickerGrid
                      v-for="month in grid"
                      :key="month.value.toString()"
                      class="calendar-grid"
                    >
                      <DatePickerGridHead>
                        <DatePickerGridRow>
                          <DatePickerHeadCell
                            v-for="day in weekDays"
                            :key="day"
                            class="calendar-head-cell"
                          >
                            {{ day }}
                          </DatePickerHeadCell>
                        </DatePickerGridRow>
                      </DatePickerGridHead>

                      <DatePickerGridBody>
                        <DatePickerGridRow
                          v-for="(weekDates, index) in month.rows"
                          :key="`week-${index}`"
                        >
                          <DatePickerCell
                            v-for="weekDate in weekDates"
                            :key="weekDate.toString()"
                            :date="weekDate"
                          >
                            <DatePickerCellTrigger
                              :day="weekDate"
                              :month="month.value"
                              class="calendar-day"
                            />
                          </DatePickerCell>
                        </DatePickerGridRow>
                      </DatePickerGridBody>
                    </DatePickerGrid>
                  </DatePickerCalendar>
                </DatePickerContent>
              </DatePickerRoot>

              <FieldError class="error">
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <Field
            v-slot="{ field }"
            :field="form.field('digestTime')"
          >
            <FieldRoot
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <FieldLabel
                as="div"
                :native-label="false"
              >
                Daily digest time
              </FieldLabel>

              <FieldDescription
                :id="`${field.path}-description`"
                class="description"
              >
                We’ll send your daily activity summary at this time.
              </FieldDescription>

              <TimeFieldRoot
                v-slot="{ segments }"
                class="control"
                aria-label="Daily digest time"
                granularity="minute"
                :aria-describedby="getDescribedBy(field.path, { hasDescription: true, isInvalid: !field.isValid })"
                :model-value="field.model ? parseTime(field.model) : undefined"
                :disabled="form.isSubmitting"
                @update:model-value="(time) => {
                  field.model = time?.toString() ?? ''
                  field.events.onChange()
                }"
                @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
              >
                <template
                  v-for="item in segments"
                  :key="item.part"
                >
                  <TimeFieldInput
                    :part="item.part"
                    class="segment"
                  >
                    {{ item.value }}
                  </TimeFieldInput>
                </template>
              </TimeFieldRoot>

              <FieldError
                :id="`${field.path}-error`"
                class="error"
              >
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <Field
            v-slot="{ field }"
            :field="form.field('notificationChannels')"
          >
            <FieldRoot
              as="fieldset"
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <legend>
                How should we notify you?
              </legend>

              <!--
                Each checkbox already gets the Field's error id and aria-invalid.
                Its own hint text is added to that list by hand.
              -->
              <CheckboxGroupRoot
                v-model="field.model"
                class="group"
                :disabled="form.isSubmitting"
                @update:model-value="field.events.onChange"
                @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
              >
                <div
                  v-for="channel in notificationChannels"
                  :key="channel.value"
                  class="choice"
                >
                  <CheckboxRoot
                    :id="`${field.path}-${channel.value}`"
                    :value="channel.value"
                    :aria-describedby="`${field.path}-${channel.value}-description`"
                    class="checkbox"
                  >
                    <CheckboxIndicator class="checkbox-indicator">
                      <CheckIcon />
                    </CheckboxIndicator>
                  </CheckboxRoot>

                  <div class="choice-content">
                    <label :for="`${field.path}-${channel.value}`">
                      {{ channel.label }}
                    </label>

                    <p
                      :id="`${field.path}-${channel.value}-description`"
                      class="description"
                    >
                      {{ channel.description }}
                    </p>
                  </div>
                </div>
              </CheckboxGroupRoot>

              <FieldError class="error">
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <Field
            v-slot="{ field }"
            :field="form.field('plan')"
          >
            <FieldRoot
              as="fieldset"
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <legend>
                Choose your plan
              </legend>

              <RadioGroupRoot
                v-model="field.model"
                class="group"
                :aria-describedby="getDescribedBy(field.path, { isInvalid: !field.isValid })"
                :aria-invalid="!field.isValid"
                :disabled="form.isSubmitting"
                @update:model-value="field.events.onChange"
                @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
              >
                <label
                  v-for="plan in plans"
                  :key="plan.value"
                  class="card"
                  :for="`${field.path}-${plan.value}`"
                >
                  <span class="choice-content">
                    <span class="card-title">
                      {{ plan.label }}
                    </span>

                    <span class="description">
                      {{ plan.description }}
                    </span>
                  </span>

                  <RadioGroupItem
                    :id="`${field.path}-${plan.value}`"
                    :value="plan.value"
                    class="radio"
                  >
                    <RadioGroupIndicator class="radio-indicator" />
                  </RadioGroupItem>
                </label>
              </RadioGroupRoot>

              <FieldError
                :id="`${field.path}-error`"
                class="error"
              >
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <Field
            v-slot="{ field }"
            :field="form.field('twoFactor')"
          >
            <FieldRoot
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <div class="field-header">
                <div class="choice-content">
                  <FieldLabel :for="field.path">
                    Two-factor authentication
                  </FieldLabel>

                  <FieldDescription
                    :id="`${field.path}-description`"
                    class="description"
                  >
                    Require a verification code when signing in.
                    Adds a second step to protect your account.
                  </FieldDescription>
                </div>

                <SwitchRoot
                  :id="field.path"
                  v-model="field.model"
                  class="switch"
                  :aria-describedby="getDescribedBy(field.path, { hasDescription: true, isInvalid: !field.isValid })"
                  :aria-invalid="!field.isValid"
                  :disabled="form.isSubmitting"
                  @update:model-value="field.events.onChange"
                  @blur="field.events.onBlur"
                >
                  <SwitchThumb class="switch-thumb" />
                </SwitchRoot>
              </div>

              <FieldError
                :id="`${field.path}-error`"
                class="error"
              >
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

          <Field
            v-slot="{ field }"
            :field="form.field('acceptedTerms')"
          >
            <FieldRoot
              as="fieldset"
              class="field"
              :name="field.path"
              :invalid="!field.isValid"
              :dirty="field.isDirty"
              :touched="field.isTouched"
            >
              <legend>
                Terms and privacy
              </legend>

              <div class="choice">
                <!-- Checkbox joins the Field by itself: id, label and error are wired for you. -->
                <CheckboxRoot
                  v-model="field.model"
                  class="checkbox"
                  :disabled="form.isSubmitting"
                  @update:model-value="field.events.onChange"
                  @blur="field.events.onBlur"
                >
                  <CheckboxIndicator class="checkbox-indicator">
                    <CheckIcon />
                  </CheckboxIndicator>
                </CheckboxRoot>

                <FieldLabel class="choice-label">
                  I agree to the Terms of Service and Privacy Policy
                </FieldLabel>
              </div>

              <FieldError class="error">
                {{ getFirstErrorMessage(field.errors) }}
              </FieldError>
            </FieldRoot>
          </Field>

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

        <ToastRoot
          v-model:open="toastOpenModel"
          class="toast"
        >
          <ToastTitle class="toast-title">
            Profile created
          </ToastTitle>

          <ToastDescription>
            <pre>{{ JSON.stringify(submittedDataHolder, undefined, 2) }}</pre>
          </ToastDescription>

          <ToastClose
            class="icon-button toast-close"
            aria-label="Dismiss"
          >
            <XIcon />
          </ToastClose>
        </ToastRoot>

        <ToastViewport class="toast-viewport" />
      </div>
    </ToastProvider>
  </ConfigProvider>
</template>

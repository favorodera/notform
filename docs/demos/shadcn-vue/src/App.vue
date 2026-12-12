<script setup lang="ts">
import {
  DateFormatter,
  getLocalTimeZone,
  now,
  parseDate,
  Time,
  today,
} from '@internationalized/date'
import { CalendarIcon, ChevronDownIcon, ChevronUpIcon, UploadIcon, XIcon } from '@lucide/vue'
import { ArrayField, Form, Field as NotField, useForm } from 'notform'
import { ConfigProvider } from 'reka-ui'
import { h, ref, useTemplateRef, watch } from 'vue'
import { toast } from 'vue-sonner'
import { z } from 'zod'
import {
  Attachment,
  AttachmentMedia,
} from '@/components/ui/attachment'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Toaster } from '@/components/ui/sonner'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'

/*
 * `focusout` bubbles, `blur` doesn't. RadioGroup and a set of checkboxes are
 * several focusable parts, so they report blur once, when focus has left the
 * whole group.
 */
function onGroupBlur(event: FocusEvent, onBlur: () => void) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    onBlur()
  }
}

// Rebuilds the array when one checkbox in the set is toggled.
function toggleValue(value: string, isChecked: boolean, values: string[] = []) {
  return isChecked
    ? [ ...values, value ]
    : values.filter((item) => item !== value)
}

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
    toast('Profile created', {
      description: h('pre', { class: 'bg-popover text-popover-foreground overflow-x-auto' }, JSON.stringify({
        ...data,
        photo: data.photo.name,
      }, undefined, 2)),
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

// The file input is the picker; the Attachment chip is the preview of what was picked.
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
    <div class="block-full inline-full">
      <Form
        :form="form"
        novalidate
        class="mx-auto grid grid-cols-1 p-4 inline-full max-inline-md"
      >
        <FieldGroup>
          <NotField
            v-slot="{ field }"
            :field="photoField"
          >
            <Field :data-invalid="!field.isValid">
              <FieldContent>
                <FieldLabel :for="field.path">
                  Profile photo
                </FieldLabel>

                <FieldDescription>
                  Shown on your public profile. JPEG, PNG or WebP, up to 2 MB.
                </FieldDescription>
              </FieldContent>

              <!--
                Mouse users click the preview. Keyboard users tab to the
                visually hidden input right after it, which lights the preview up.
              -->
              <Attachment
                orientation="vertical"
                :state="field.isValid ? 'done' : 'error'"
                class="
                  border-dashed inline-min!

                  hover:border-primary

                  has-[+input:focus-visible]:border-ring
                  has-[+input:focus-visible]:ring-ring/50
                  has-[+input:focus-visible]:ring-3
                "
                @click="photoInputRef?.click()"
              >
                <AttachmentMedia
                  :variant="photoPreviewUrl ? 'image' : undefined"
                  class="block-16! inline-16!"
                >
                  <img
                    v-if="photoPreviewUrl"
                    :src="photoPreviewUrl"
                    :alt="`Preview of ${field.model.name}`"
                  >

                  <UploadIcon v-else />
                </AttachmentMedia>
              </Attachment>

              <!-- `accept` narrows the picker. The schema still decides what is valid. -->
              <input
                :id="field.path"
                ref="photoInputRef"
                :key="form.resetCount"
                accept="image/jpeg,image/png,image/webp"
                :aria-invalid="!field.isValid"
                :disabled="form.isSubmitting"
                type="file"
                class="sr-only"
                @blur="field.events.onBlur"
                @change="(event) => {
                  field.model = (event.target as HTMLInputElement).files?.[0] as File
                  field.events.onChange()
                }"
              >

              <FieldError :errors="field.errors" />
            </Field>
          </NotField>

          <NotField
            v-slot="{ field }"
            :field="form.field('fullName')"
          >
            <Field :data-invalid="!field.isValid">
              <FieldLabel :for="field.path">
                Full name
              </FieldLabel>

              <Input
                :id="field.path"
                v-model="field.model"
                v-bind="field.events"
                :aria-invalid="!field.isValid"
                :disabled="form.isSubmitting"
                autocomplete="name"
                placeholder="Alex Morgan"
              />

              <FieldError :errors="field.errors" />
            </Field>
          </NotField>

          <ArrayField
            v-slot="{ arrayField }"
            :array-field="form.arrayField('emails')"
          >
            <FieldSet>
              <FieldLegend variant="label">
                Email addresses
              </FieldLegend>

              <FieldDescription>
                The first address is your primary email. Add a backup for account recovery.
              </FieldDescription>

              <FieldGroup class="gap-3">
                <NotField
                  v-for="item in arrayField.items"
                  :key="item.id"
                  v-slot="{ field }"
                  :field="item.field('address')"
                >
                  <Field :data-invalid="!field.isValid">
                    <FieldLabel
                      :for="field.path"
                      class="sr-only"
                    >
                      Email address {{ item.index + 1 }}
                    </FieldLabel>

                    <InputGroup>
                      <InputGroupInput
                        :id="field.path"
                        v-model="field.model"
                        v-bind="field.events"
                        :aria-invalid="!field.isValid"
                        :disabled="form.isSubmitting"
                        :placeholder="item.index === 0 ? 'you@example.com' : 'backup@example.com'"
                        autocomplete="email"
                        type="email"
                      />

                      <InputGroupAddon
                        v-if="arrayField.items.length > 1"
                        align="inline-end"
                      >
                        <InputGroupButton
                          aria-label="Move up"
                          :disabled="item.index === 0 || form.isSubmitting"
                          size="icon-xs"
                          type="button"
                          variant="ghost"
                          @click="arrayField.move(item.index, item.index - 1)"
                        >
                          <ChevronUpIcon />
                        </InputGroupButton>

                        <InputGroupButton
                          aria-label="Move down"
                          :disabled="item.index === arrayField.items.length - 1 || form.isSubmitting"
                          size="icon-xs"
                          type="button"
                          variant="ghost"
                          @click="arrayField.move(item.index, item.index + 1)"
                        >
                          <ChevronDownIcon />
                        </InputGroupButton>

                        <InputGroupButton
                          aria-label="Remove"
                          :disabled="form.isSubmitting"
                          size="icon-xs"
                          type="button"
                          variant="ghost"
                          @click="arrayField.remove(item.index)"
                        >
                          <XIcon />
                        </InputGroupButton>
                      </InputGroupAddon>
                    </InputGroup>

                    <FieldError :errors="field.errors" />
                  </Field>
                </NotField>

                <FieldError :errors="arrayField.errors" />

                <Button
                  class="inline-full"
                  :disabled="arrayField.items.length >= 5 || form.isSubmitting"
                  size="sm"
                  type="button"
                  variant="outline"
                  @click="arrayField.append({ address: '' })"
                >
                  Add another email
                </Button>
              </FieldGroup>
            </FieldSet>
          </ArrayField>

          <NotField
            v-slot="{ field }"
            :field="form.field('bio')"
          >
            <Field :data-invalid="!field.isValid">
              <div class="flex items-center justify-between gap-2">
                <FieldLabel :for="field.path">
                  Bio
                </FieldLabel>

                <span class="text-muted-foreground text-sm">
                  {{ field.model?.length ?? 0 }}/160
                </span>
              </div>

              <Textarea
                :id="field.path"
                v-model="field.model"
                v-bind="field.events"
                :aria-invalid="!field.isValid"
                :disabled="form.isSubmitting"
                placeholder="Frontend engineer who loves building fast, accessible web apps. Open to freelance and contract work."
                :rows="4"
              />

              <FieldError :errors="field.errors" />
            </Field>
          </NotField>

          <NotField
            v-slot="{ field }"
            :field="form.field('yearsOfExperience')"
          >
            <Field :data-invalid="!field.isValid">
              <FieldLabel :for="field.path">
                Years of experience
              </FieldLabel>

              <NumberField
                :id="field.path"
                v-model="field.model"
                :disabled="form.isSubmitting"
                @update:model-value="field.events.onChange"
              >
                <NumberFieldContent>
                  <NumberFieldDecrement />

                  <!-- aria-invalid goes on the focusable input, not on the root div. -->
                  <NumberFieldInput
                    :aria-invalid="!field.isValid"
                    @blur="field.events.onBlur"
                  />

                  <NumberFieldIncrement />
                </NumberFieldContent>
              </NumberField>

              <FieldError :errors="field.errors" />
            </Field>
          </NotField>

          <NotField
            v-slot="{ field }"
            :field="form.field('language')"
          >
            <Field :data-invalid="!field.isValid">
              <FieldContent>
                <FieldLabel :for="field.path">
                  Preferred language
                </FieldLabel>

                <FieldDescription>
                  Used for the app, emails and support.
                </FieldDescription>
              </FieldContent>

              <!-- eslint-disable-next-line vue-a11y/form-control-has-label -->
              <Select
                v-model="field.model"
                @update:model-value="field.events.onChange"
              >
                <SelectTrigger
                  :id="field.path"
                  :aria-invalid="!field.isValid"
                  class="inline-full"
                  :disabled="form.isSubmitting"
                  @blur="field.events.onBlur"
                >
                  <SelectValue placeholder="Select a language" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem
                    v-for="language in languages"
                    :key="language.value"
                    :value="language.value"
                  >
                    {{ language.label }}
                  </SelectItem>
                </SelectContent>
              </Select>

              <FieldError :errors="field.errors" />
            </Field>
          </NotField>

          <NotField
            v-slot="{ field }"
            :field="form.field('availableFrom')"
          >
            <Field :data-invalid="!field.isValid">
              <FieldContent>
                <FieldLabel :for="field.path">
                  Available from
                </FieldLabel>

                <FieldDescription>
                  The earliest date you can start a new project.
                </FieldDescription>
              </FieldContent>

              <Popover v-slot="{ close: closePopover }">
                <PopoverTrigger as-child>
                  <Button
                    :id="field.path"
                    type="button"
                    variant="outline"
                    :disabled="form.isSubmitting"
                    :aria-invalid="!field.isValid"
                    class="justify-start text-start font-normal inline-full"
                    :class="{ 'text-muted-foreground': !field.model }"
                    @blur="field.events.onBlur"
                  >
                    <CalendarIcon class="me-2 block-4 inline-4" />
                    {{ field.model ? formatDate(field.model) : 'Pick a date' }}
                  </Button>
                </PopoverTrigger>

                <PopoverContent class="p-0 inline-auto">
                  <Calendar
                    :model-value="field.model ? parseDate(field.model) : undefined"
                    :min-value="currentDate"
                    initial-focus
                    @update:model-value="(date) => {
                      field.model = date?.toString() ?? ''
                      field.events.onChange()
                      closePopover()
                    }"
                  />
                </PopoverContent>
              </Popover>

              <FieldError :errors="field.errors" />
            </Field>
          </NotField>

          <NotField
            v-slot="{ field }"
            :field="form.field('digestTime')"
          >
            <Field :data-invalid="!field.isValid">
              <FieldContent>
                <FieldLabel :for="field.path">
                  Daily digest time
                </FieldLabel>

                <FieldDescription>
                  We’ll send your daily activity summary at this time.
                </FieldDescription>
              </FieldContent>

              <Input
                :id="field.path"
                v-model="field.model"
                v-bind="field.events"
                :aria-invalid="!field.isValid"
                :disabled="form.isSubmitting"
                type="time"
              />

              <FieldError :errors="field.errors" />
            </Field>
          </NotField>

          <NotField
            v-slot="{ field }"
            :field="form.field('notificationChannels')"
          >
            <FieldSet :data-invalid="!field.isValid">
              <FieldLegend>
                How should we notify you?
              </FieldLegend>

              <FieldGroup
                class="gap-3"
                @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
              >
                <Field
                  v-for="channel in notificationChannels"
                  :key="channel.value"
                  orientation="horizontal"
                >
                  <Checkbox
                    :id="`${field.path}-${channel.value}`"
                    :model-value="field.model?.includes(channel.value)"
                    :aria-invalid="!field.isValid"
                    :disabled="form.isSubmitting"
                    @update:model-value="(checked) => {
                      field.model = toggleValue(channel.value, checked === true, field.model)
                      field.events.onChange()
                    }"
                  />

                  <FieldContent>
                    <FieldLabel :for="`${field.path}-${channel.value}`">
                      {{ channel.label }}
                    </FieldLabel>

                    <FieldDescription>
                      {{ channel.description }}
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </FieldGroup>

              <FieldError :errors="field.errors" />
            </FieldSet>
          </NotField>

          <NotField
            v-slot="{ field }"
            :field="form.field('plan')"
          >
            <FieldSet :data-invalid="!field.isValid">
              <FieldLegend>
                Choose your plan
              </FieldLegend>

              <RadioGroup
                v-model="field.model"
                :aria-invalid="!field.isValid"
                :disabled="form.isSubmitting"
                @update:model-value="field.events.onChange"
                @focusout="(event: FocusEvent) => onGroupBlur(event, field.events.onBlur)"
              >
                <FieldLabel
                  v-for="plan in plans"
                  :key="plan.value"
                  :for="`${field.path}-${plan.value}`"
                >
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldTitle>
                        {{ plan.label }}
                      </FieldTitle>

                      <FieldDescription>
                        {{ plan.description }}
                      </FieldDescription>
                    </FieldContent>

                    <RadioGroupItem
                      :id="`${field.path}-${plan.value}`"
                      :value="plan.value"
                    />
                  </Field>
                </FieldLabel>
              </RadioGroup>

              <FieldError :errors="field.errors" />
            </FieldSet>
          </NotField>

          <NotField
            v-slot="{ field }"
            :field="form.field('twoFactor')"
          >
            <Field
              :data-invalid="!field.isValid"
              orientation="horizontal"
            >
              <FieldContent>
                <FieldLabel :for="field.path">
                  Two-factor authentication
                </FieldLabel>

                <FieldDescription>
                  Require a verification code when signing in.
                  Adds a second step to protect your account.
                </FieldDescription>

                <FieldError :errors="field.errors" />
              </FieldContent>

              <Switch
                :id="field.path"
                v-model="field.model"
                :aria-invalid="!field.isValid"
                :disabled="form.isSubmitting"
                @blur="field.events.onBlur"
                @update:model-value="field.events.onChange"
              />
            </Field>
          </NotField>

          <NotField
            v-slot="{ field }"
            :field="form.field('acceptedTerms')"
          >
            <FieldSet :data-invalid="!field.isValid">
              <FieldLegend>
                Terms and privacy
              </FieldLegend>

              <FieldGroup>
                <Field orientation="horizontal">
                  <Checkbox
                    :id="field.path"
                    v-model="field.model"
                    :aria-invalid="!field.isValid"
                    :disabled="form.isSubmitting"
                    @blur="field.events.onBlur"
                    @update:model-value="field.events.onChange"
                  />

                  <FieldLabel
                    :for="field.path"
                    class="font-normal"
                  >
                    I agree to the Terms of Service and Privacy Policy
                  </FieldLabel>
                </Field>
              </FieldGroup>

              <FieldError :errors="field.errors" />
            </FieldSet>
          </NotField>

          <Field
            orientation="horizontal"
            class="
              justify-between

              *:flex-1
            "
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
              Create profile
            </Button>
          </Field>
        </FieldGroup>
      </Form>

      <Toaster />
    </div>
  </ConfigProvider>
</template>

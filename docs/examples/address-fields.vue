<script setup lang="ts">
import type { UseFormInstance } from 'notform'
import type { checkoutSchema } from './checkout-schema'
import TextField from './text-field.vue'

const props = defineProps<{ form: UseFormInstance<typeof checkoutSchema> }>()
</script>

<template>
  <fieldset>
    <legend>Address</legend>

    <TextField
      :field="props.form.field('address.street')"
      label="Street"
      autocomplete="address-line1"
    />

    <TextField
      :field="props.form.field('address.city')"
      label="City"
      autocomplete="address-level2"
    />
  </fieldset>
</template>

<script setup lang="ts">
import { ArrayField, Field, FieldError, Form, useForm } from 'notform'
import { z } from 'zod'
import { api } from './api'

const form = useForm({
  initialValues: { teams: [ { members: [ { email: '' } ], name: 'Design' } ] },
  async onSubmit(data) {
    await api.post('/teams', data)
  },
  schema: z.object({
    teams: z.array(z.object({
      members: z.array(z.object({ email: z.email('Enter a valid email.') })).min(1, 'Add a member.'),
      name: z.string().min(1, 'Name the team.'),
    })),
  }),
})
</script>

<template>
  <Form
    :form="form"
    novalidate
  >
    <ArrayField
      v-slot="{ arrayField: teams }"
      :array-field="form.arrayField('teams')"
    >
      <fieldset
        v-for="team in teams.items"
        :key="team.id"
      >
        <legend>Team {{ team.index + 1 }}</legend>

        <Field
          v-slot="{ field }"
          :field="team.field('name')"
        >
          <label>
            Name
            <input
              v-model="field.model"
              v-bind="field.events"
            >
          </label>

          <FieldError :errors="field" />
        </Field>

        <ArrayField
          v-slot="{ arrayField: members }"
          :array-field="team.arrayField('members')"
        >
          <Field
            v-for="member in members.items"
            :key="member.id"
            v-slot="{ field }"
            :field="member.field('email')"
          >
            <label>
              Member {{ member.index + 1 }}
              <input
                v-model="field.model"
                v-bind="field.events"
                type="email"
              >
            </label>

            <FieldError :errors="field" />
          </Field>

          <FieldError :errors="members" />

          <div>
            <button
              type="button"
              @click="members.append({ email: '' })"
            >
              Add member
            </button>

            <button
              type="button"
              @click="teams.remove(team.index)"
            >
              Remove team
            </button>
          </div>
        </ArrayField>
      </fieldset>

      <button
        type="button"
        @click="teams.append({ members: [{ email: '' }], name: '' })"
      >
        Add team
      </button>

      <button
        type="submit"
        :disabled="form.isSubmitting"
      >
        Save teams
      </button>
    </ArrayField>
  </Form>
</template>

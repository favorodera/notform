<script setup lang="ts">
import { ArrayField, Field, FieldError, Form, useForm } from 'notform'
import { ref } from 'vue'
import { z } from 'zod'

const saved = ref<{ groups: number, members: number }>()

const schema = z.object({
  groups: z
    .array(z.object({
      members: z.array(z.object({
        email: z.email('Enter a valid email address.'),
      }))
        .min(1, 'Add at least one member.'),
      name: z.string().min(1, 'Name the group.'),
    }))
    .min(1, 'Add at least one group.'),
})

const form = useForm({
  initialValues: {
    groups: [{ members: [{ email: '' }], name: '' }],
  },
  async onSubmit(data) {
    await new Promise((resolve) => {
      setTimeout(resolve, 800)
    })

    saved.value = {
      groups: data.groups.length,
      members: data.groups.reduce(
        (total, group) => {
          return total + group.members.length
        },
        0,
      ),
    }
  },
  schema,
})

function onReset() {
  void form.reset()
  saved.value = undefined
}
</script>

<template>
  <Form
    :form="form"
    novalidate
    class="stack"
    @reset.prevent="onReset"
  >
    <ArrayField
      v-slot="{ arrayField: groups }"
      :array-field="form.arrayField('groups')"
    >
      <!-- key by id: the index changes when items move -->
      <fieldset
        v-for="group in groups.items"
        :key="group.id"
        class="stack"
      >
        <legend>Group {{ group.index + 1 }}</legend>

        <Field
          v-slot="{ field }"
          :field="group.field('name')"
        >
          <div class="field">
            <label :for="field.path">Group name</label>

            <div class="row">
              <input
                :id="field.path"
                v-model="field.model"
                v-bind="field.events"
                placeholder="Design team"
                type="text"
              >

              <button
                type="button"
                class="button"
                aria-label="Move group up"
                :disabled="group.index === 0 || form.isSubmitting"
                @click="groups.move(group.index, group.index - 1)"
              >
                &uarr;
              </button>

              <button
                type="button"
                class="button"
                aria-label="Move group down"
                :disabled="group.index === groups.items.length - 1 || form.isSubmitting"
                @click="groups.move(group.index, group.index + 1)"
              >
                &darr;
              </button>

              <button
                type="button"
                class="button"
                aria-label="Remove group"
                :disabled="form.isSubmitting"
                @click="groups.remove(group.index)"
              >
                &times;
              </button>
            </div>

            <FieldError
              :errors="field"
              class="error"
            />
          </div>
        </Field>

        <!-- inner array: created from the group item, not from the form -->
        <ArrayField
          v-slot="{ arrayField: members }"
          :array-field="group.arrayField('members')"
        >
          <Field
            v-for="member in members.items"
            :key="member.id"
            v-slot="{ field }"
            :field="member.field('email')"
          >
            <div class="field">
              <label :for="field.path">Member {{ member.index + 1 }}</label>

              <div class="row">
                <input
                  :id="field.path"
                  v-model="field.model"
                  v-bind="field.events"
                  placeholder="name@example.com"
                  type="email"
                >

                <button
                  type="button"
                  class="button"
                  aria-label="Move member up"
                  :disabled="member.index === 0 || form.isSubmitting"
                  @click="members.move(member.index, member.index - 1)"
                >
                  &uarr;
                </button>

                <button
                  type="button"
                  class="button"
                  aria-label="Move member down"
                  :disabled="member.index === members.items.length - 1 || form.isSubmitting"
                  @click="members.move(member.index, member.index + 1)"
                >
                  &darr;
                </button>

                <button
                  type="button"
                  class="button"
                  aria-label="Remove member"
                  :disabled="form.isSubmitting"
                  @click="members.remove(member.index)"
                >
                  &times;
                </button>
              </div>

              <FieldError
                :errors="field"
                class="error"
              />
            </div>
          </Field>

          <!-- errors on the members array itself, such as the minimum count -->
          <FieldError
            :errors="members"
            class="error"
          />

          <div class="actions">
            <button
              type="button"
              class="button"
              :disabled="form.isSubmitting"
              @click="members.append({ email: '' })"
            >
              Add member
            </button>
          </div>
        </ArrayField>
      </fieldset>

      <!-- errors on the groups array itself, such as the minimum count -->
      <FieldError
        :errors="groups"
        class="error"
      />

      <div class="actions">
        <button
          type="button"
          class="button"
          :disabled="form.isSubmitting"
          @click="groups.append({ name: '', members: [{ email: '' }] })"
        >
          Add group
        </button>
      </div>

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
          {{ form.isSubmitting ? 'Saving...' : 'Save' }}
        </button>
      </div>
    </ArrayField>

    <p
      v-if="saved"
      class="status"
      role="status"
    >
      Saved {{ saved.groups }} group(s) with {{ saved.members }} member(s).
    </p>
  </Form>
</template>

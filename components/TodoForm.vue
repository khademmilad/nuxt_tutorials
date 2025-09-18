
<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../stores/useTodoStore'
import { useValidation } from '../composables/useValidation'
import BaseInput from './BaseInput.vue'
import BaseButton from './BaseButton.vue'

const title = ref('')
const store = useTodoStore()
const { errors, validateTodo } = useValidation()
const emit = defineEmits(['added'])

const submit = async () => {
  if (!validateTodo(title.value)) return
  await store.addTodo({ title: title.value })
  title.value = ''
  emit('added')
}
</script>

<template>
  <form @submit.prevent="submit" class="bg-white shadow rounded-lg p-4 flex flex-col gap-3 max-w-xl mx-auto mb-6">
    <div class="flex gap-2 items-center">
      <BaseInput
        v-model="title"
        placeholder="What needs to be done?"
        class="focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
      />
      <BaseButton type="submit" class="h-10">Add</BaseButton>
    </div>
    <div v-if="errors.title" class="text-red-600 mt-2">{{ errors.title }}</div>
  </form>
</template>
<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div class="bg-white rounded-lg shadow-lg w-full max-w-md relative border-2 border-gray-400 windows98-modal">
      <button @click="close" class="absolute top-2 right-2 text-gray-500 hover:text-black text-xl font-bold px-2 py-0.5 border border-gray-400 bg-gray-200 rounded windows98-x">×</button>
      <div class="p-6">
        <slot />
        <div class="flex justify-end mt-6">
          <button @click="save" class="windows98-btn px-6 py-1 border border-gray-400 bg-gray-200 text-black font-bold rounded shadow-inner hover:bg-gray-300 active:bg-gray-100">Save</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ show: boolean }>()
const emit = defineEmits(['close', 'save'])
const close = () => emit('close')
const save = () => emit('save')
</script>

<style scoped>
.windows98-modal {
  box-shadow: 4px 4px 0 #888, 8px 8px 0 #ccc;
  border-radius: 6px;
  border-width: 2px;
  border-style: outset;
  background: #f0f0f0;
}
.windows98-btn {
  font-family: 'Tahoma', 'Geneva', sans-serif;
  border-width: 2px;
  border-style: outset;
  background: #e0e0e0;
  color: #222;
  box-shadow: 2px 2px 0 #bbb;
  transition: background 0.1s;
}
.windows98-btn:active {
  border-style: inset;
  background: #d0d0d0;
}
.windows98-x {
  font-family: 'Tahoma', 'Geneva', sans-serif;
  border-width: 2px;
  border-style: outset;
  background: #e0e0e0;
  color: #222;
  width: 32px;
  height: 32px;
  line-height: 24px;
  text-align: center;
  box-shadow: 1px 1px 0 #bbb;
  transition: background 0.1s;
}
.windows98-x:active {
  border-style: inset;
  background: #d0d0d0;
}
</style>

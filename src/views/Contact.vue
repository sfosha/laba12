<template>

  <div class="page">

    <h1>Форма отправки</h1>

    <input
      type="text"
      placeholder="Имя"
      v-model="store.firstName"
    />

    <input
      type="text"
      placeholder="Фамилия"
      v-model="store.lastName"
    />

    <button @click="store.sendForm()">

      Отправить:3

    </button>

  </div>

</template>

<script setup>

import { useMainStore } from '../stores/store'

const store = useMainStore()

</script>

<style scoped>

.page {
  padding: 20px;
}

input {
  display: block;
  margin-bottom: 15px;
  padding: 10px;
  width: 300px;
}

button {
  padding: 10px 20px;
  cursor: pointer;
}

</style>
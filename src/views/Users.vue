<template>

  <div class="page">

    <h1>Пользователи</h1>

    <ul>

      <li
        v-for="user in store.users"
        :key="user.id"
      >
        {{ user.name }}
      </li>

    </ul>

  </div>

</template>

<script setup>

import { onMounted } from 'vue'

import { useMainStore } from '../stores/store'

const store = useMainStore()

onMounted(() => {
  store.getUsers()
})

</script>

<style scoped>

.page {
  padding: 20px;
}

</style>
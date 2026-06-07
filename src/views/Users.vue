<template>
  <div class="page">
    <h1>коты картинки</h1>
    
    <ul>
      <li v-for="user in store.users" :key="user.id">
        <div>
          <h3>{{ user.name }}</h3>
          <img :src="user.image" alt="Статус" width="200">
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useMainStore } from '@/stores/store'

const store = useMainStore()

onMounted(() => {
  store.getUsers()
})
</script>

<style scoped>
.page {
  padding: 20px;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

li {
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 5px;
  text-align: center;
}

img {
  max-width: 100%;
  height: auto;
}
</style>

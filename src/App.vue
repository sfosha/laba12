<template>

  <div>

    <nav>

      <RouterLink to="/">Главная</RouterLink>

      <RouterLink to="/users">Пользователи</RouterLink>

      <RouterLink to="/contact">Контакты</RouterLink>

    </nav>

    <RouterView />

  </div>

</template>

<style>

body {
  margin: 0;
  font-family: Arial;
}

nav {
  background: black;
  padding: 20px;
}

nav a {
  color: white;
  margin-right: 20px;
  text-decoration: none;
}

</style>
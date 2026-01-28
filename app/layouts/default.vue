<template>
  <div>
    <header class="shadow-sm bg-white">
      <nav class="container mx-auto p-4 flex justify-between">
        <NuxtLink to="/" class="font-bold">Logo</NuxtLink>
        <ul class="flex gap-4">
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/about">About</NuxtLink></li>
          <li><NuxtLink to="/products" class="btn">Products</NuxtLink></li>
        </ul>
      </nav>
    </header>
    <main class="container mx-auto p-4">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
/* nav {
  display: flex;
  justify-content: space-between;
}
ul {
  list-style: none;
  text-decoration: none;
  display: flex;
  gap: 1rem;
  flex-direction: row;
} */

.router-link-exact-active {
  color: #12b488;
}
</style>

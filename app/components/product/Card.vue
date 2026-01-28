<template>
  <div class="card flex flex-col justify-between h-full text-center">
    <div>
      <img :src="product.image" alt="product thumb" class="thumb" />
      <p class="font-bold text-gray-500 m-4 truncate">{{ product.title }}</p>
    </div>
    <NuxtLink :to="`/products/${product.id}`" class="border p-4 block">
      <p class="btn my-4">View Details</p>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import type { Product } from "~/pages/products/index.vue";

const { product } = defineProps<{ product: Product }>();
</script>

<style scoped>
.thumb {
  max-height: 8rem;
  max-width: 70%;
  margin: 0 auto;
}
</style>

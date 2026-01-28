<template>
  <div class="grid grid-cols-4 gap-5">
    <div v-for="product in products" :key="product.id">
      <ProductCard :product="product" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AsyncDataRequestStatus } from "#app";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

definePageMeta({
  layout: "products",
});

const {
  data: products,
  status,
  error,
  refresh,
  clear,
} = await useFetch<Product[], AsyncDataRequestStatus>(
  "https://fakestoreapi.com/products",
);

useHead({
  title: "Products Page",
  meta: [
    {
      name: "description",
      content: "This is the products page listing all products.",
    },
  ],
});
</script>

<style scoped></style>

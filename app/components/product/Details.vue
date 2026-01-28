<template>
  <div class="card">
    <div class="grid grid-cols-2 gap-10">
      <div class="p-7">
        <img :src="product.image" alt="product thumb" class="mx-auto my-7" />
      </div>
      <div class="p-7">
        <h2 class="text-4xl my-7">{{ product.title }}</h2>
        <p class="text-xl my-7">Price - $ {{ product.price }}</p>
        <h3 class="font-bold border-b-2 mb-4 pb-2">Product description</h3>
        <p class="text-gray-500 mb-7">{{ product.description }}</p>
        <p class="mb-4">
          Category:
          <span class="italic text-gray-500">{{ product.category }}</span>
        </p>
        <p>
          Rating:
          <span class="font-bold text-yellow-500">
            {{ product.rating.rate }} / 5
          </span>
          ({{ product.rating.count }} reviews)
        </p>
        <button class="btn flex mt-4">
          <i class="material-icons mr-2">add_shopping_cart</i>
          <span>Add to cart</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from "~/pages/products/index.vue";

// const { product } = defineProps<{ product: Product }>();

const { product } = defineProps<{ product: Product }>();
</script>

<style scoped>
img {
  max-width: 25rem;
}
</style>

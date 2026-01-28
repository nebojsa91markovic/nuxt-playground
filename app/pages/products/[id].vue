<template>
  <div>
    <Head>
      <Title>Nuxt Product Details {{ product?.title }}</Title>
      <Meta
        name="description"
        :content="`Details about product ${product?.title}`"
      />
    </Head>
    <ProductDetails v-if="product" :product="product" />
  </div>
</template>

<script setup lang="ts">
import type { Product } from "./index.vue";

definePageMeta({
  layout: "products",
});

const { id } = useRoute().params;
const baseUrl = "https://fakestoreapi.com/";
const uri = `${baseUrl}/products/${id}`;

const { data: product, error } = await useFetch<Product>(uri, {
  key: `product-${id}`,
});

if (!product.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Product not found",
    fatal: true,
  });
}

// const {
//   data: product,
//   error,
//   refresh,
//   pending,
// } = await useAsyncData<Product>(`product-${id}`, () =>
//   $fetch(`https://fakestoreapi.com/products/${id}`),
// );
</script>

<style scoped></style>

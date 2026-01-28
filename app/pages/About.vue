<template>
  <div>
    <h2>About</h2>
    <p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis sapiente
      culpa expedita minima, esse sed eos! Possimus optio similique repudiandae
      quos rem qui numquam officia. Laborum recusandae numquam odit dolorum?
    </p>
    <p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis sapiente
      culpa expedita minima, esse sed eos! Possimus optio similique repudiandae
      quos rem qui numquam officia. Laborum recusandae numquam odit dolorum?
    </p>
    <div>{{ data }}</div>
  </div>
</template>

<script setup lang="ts">
// const { data } = await useFetch("/api/nebojsa/?lastname=Markovic", {
//   method: "POST",
//   body: { age: 34 },
// });

const { data } = await useFetch("/api/currency/RSD");
// const { data } = await useFetch("/api/nebojsa");
</script>
<style scoped>
h2 {
  margin-bottom: 1rem;
}
p {
  margin-bottom: 1rem 0;
}
</style>

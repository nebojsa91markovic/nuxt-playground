export default defineEventHandler(async (event) => {
  //   // handle query parameters
  //   const { lastname } = getQuery(event);

  //   // handle post data
  //   const { age } = await readBody(event);

  //   api call with private key
  const { data } = await $fetch<{ data: unknown }>(
    "https://api.currencyapi.com/v3/latest?apikey=cur_live_EWLiPViIwsyHPBxr5cebEkRAxsRm9TOXV70HOLEp",
  );

  //   return { message: `Hello from Nebojsa ${lastname} API! Your age is ${age}` };
  return data;
});

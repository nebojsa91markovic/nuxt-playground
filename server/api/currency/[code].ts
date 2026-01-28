export default defineEventHandler(async (event) => {
  event.context.params;
  const { code } = getRouterParams(event);
  const { currencyKey } = useRuntimeConfig();

  const uri = `https://api.currencyapi.com/v3/latest?currencies=${code}&apikey=${currencyKey}&base_currency=EUR`;

  const { data } = await $fetch<{ data: unknown }>(uri);
  return data;
});

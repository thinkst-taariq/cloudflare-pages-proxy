export async function onRequestGet({ env, request }) {
  const requestUrl = new URL(request.url);
  const canaryUrl = new URL(requestUrl.pathname + requestUrl.search, "http://canarytokens.com");

  await fetch(canaryUrl);

  return env.ASSETS.fetch("https://assets.local/index.html");
}

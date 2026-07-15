export async function onRequestGet({ env }) {
  await fetch("http://canarytokens.com/traffic/5ferzlgih1uh990kb2jnlhlhn/contact.php");

  return env.ASSETS.fetch("https://assets.local/index.html");
}

const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express"),
  jwt = require("jsonwebtoken");
test("coach enforces login, turn order and bounded model requests", async (t) => {
  process.env.JWT_SECRET = require("crypto").randomBytes(32).toString("hex");
  const app = express();
  app.use(express.json(), require("./coach"));
  const server = app.listen(0, "127.0.0.1");
  await require("events").once(server, "listening");
  t.after(() => server.close());
  const request = fetch;
  const input = {
    scene: "hotel",
    language: "French",
    messages: [{ role: "user", content: "Bonjour" }],
  };
  async function post(body, login = true) {
    return request("http://127.0.0.1:" + server.address().port, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: login
          ? "Bearer " + jwt.sign({ userId: "test" }, process.env.JWT_SECRET)
          : "",
      },
      body: JSON.stringify(body),
    });
  }
  assert.equal((await post(input, false)).status, 401);
  for (const invalid of [
    { scene: "other" },
    { messages: [] },
    { messages: [{ role: "system", content: "hello" }] },
    { messages: [{ role: "user", content: "x".repeat(601) }] },
  ])
    assert.equal((await post({ ...input, ...invalid })).status, 400);
  const response = {
    reply: "Bonjour",
    translation: "Hello",
    tip: "Say hello.",
  };
  t.mock.method(global, "fetch", async (url, opts) => {
    assert.equal(url, "http://127.0.0.1:11434/api/chat");
    assert.equal(JSON.parse(opts.body).messages.at(-1).content, "Bonjour");
    return Response.json({ message: { content: JSON.stringify(response) } });
  });
  assert.deepEqual(await (await post(input)).json(), response);
  global.fetch.mock.mockImplementation(async () =>
    Response.json({ message: { content: "bad" } }),
  );
  assert.equal((await post(input)).status, 503);
});

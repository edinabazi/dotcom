import { test, expect, spyOn } from "bun:test";
import worker from "../workers/datafast-proxy";

// Cloudflare exposes waitUntil on the prototype, not as an enumerable property.
class Context {
  tasks: Promise<unknown>[] = [];
  waitUntil(task: Promise<unknown>) { this.tasks.push(task); }
}

test("crawler reporting survives the response and preserves status and website", async () => {
  const outbound = spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}"));
  try {
    const ctx = new Context();
    const page = new Response("page", { status: 200 });
    const response = await worker.fetch(
      new Request("https://edinabazi.com/", { headers: { "User-Agent": "ChatGPT-User/1.0" } }),
      { ASSETS: { fetch: async () => page } } as never,
      ctx as never,
    );
    expect(response).toBe(page);
    expect(ctx.tasks).toHaveLength(1);
    await Promise.all(ctx.tasks);
    expect(outbound).toHaveBeenCalledTimes(1);
    const body = JSON.parse(outbound.mock.calls[0][1]!.body as string);
    expect(body.websiteId).toBe("dfid_xfzlnqC3gBftSSeuTt5It");
    expect(body.ai.statusCode).toBe(200);
    expect(body.href).toBe("https://edinabazi.com/");
  } finally { outbound.mockRestore(); }
});

test("normal visitors do not generate crawler events", async () => {
  const outbound = spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}"));
  try {
    const ctx = new Context();
    await worker.fetch(new Request("https://edinabazi.com/"),
      { ASSETS: { fetch: async () => new Response("page") } } as never, ctx as never);
    expect(ctx.tasks).toHaveLength(0);
    expect(outbound).not.toHaveBeenCalled();
  } finally { outbound.mockRestore(); }
});

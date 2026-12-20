import { Hono } from "hono"

const app = new Hono()

// Rate limit
app.use("*", async (c, next) => {
  const ip = c.req.header("cf-connecting-ip") ?? "local"
  const { success } = await c.env.my_ratelimit_ippin.limit({ key: ip })
  if (!success) {
    return c.json({ error: "Too many requests" }, 429)
  }
  await next()
})

// Get IP json
app.get("/api/get", (c) => {
  const cf = c.req.raw.cf ?? {}
  c.header("Cache-Control", "no-store")
  return c.json({
    ip: c.req.header("cf-connecting-ip") ?? null,
    country: cf.country ?? null,
    city: cf.city ?? null,
    continent: cf.continent ?? null,
    region: cf.region ?? null,
    regionCode: cf.regionCode ?? null,
    timezone: cf.timezone ?? null,
    longitude: cf.longitude ?? null,
    latitude: cf.latitude ?? null,
    postalCode: cf.postalCode ?? null,
  })
})

export default app
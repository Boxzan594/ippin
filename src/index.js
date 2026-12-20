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
app.get("/api/get/:ip?", async (c) => {
  const ip = c.req.param("ip")?.trim()
  const cf = c.req.raw.cf ?? {}

  if (!ip) {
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
  }

  let data
  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`)
    if (!res.ok) {
      return c.json({ error: "Upstream lookup failed" }, 502)
    }
    data = await res.json()
  } catch {
    return c.json({ error: "Upstream lookup failed" }, 502)
  }

  if (!data.success) {
    return c.json({ error: data.message ?? "Invalid IP" }, 400)
  }

  return c.json({
      ip: ip ?? data.ip,
      country: data.country_code ?? null,
      city: data.city ?? null,
      continent: data.continent ?? null,
      region: data.region ?? null,
      regionCode: data.region_code ?? null,
      timezone: data.timezone.id ?? null,
      longitude: data.longitude ?? null,
      latitude: data.latitude ?? null,
      postalCode: data.postal ?? null,
  })
})

export default app
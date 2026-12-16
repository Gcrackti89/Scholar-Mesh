import { zValidator } from "@hono/zod-validator";
import { drizzle } from "drizzle-orm/d1";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { HTTPException } from "hono/http-exception";
import { z } from "zod";
import { evaluateEligibility } from "@scholarmesh/eligibility-engine";
import { compareFunding } from "@scholarmesh/funding-engine";
import {
  EligibilityRequestSchema,
  FundingCompareRequestSchema,
  OpportunityQuerySchema,
} from "@scholarmesh/schemas";
import {
  DEMO_OPPORTUNITIES,
  getOpportunity,
  listOpportunities,
} from "@scholarmesh/source-registry";
import { dataImportJobs, opportunities } from "./schema";

interface Env {
  DB: D1Database;
  MAIN_SITE_ORIGIN?: string;
  PEER_DEMO_ORIGIN?: string;
}

const app = new Hono<{ Bindings: Env }>().basePath("/api/v1");
const rateCounts = new Map<string, { count: number; reset: number }>();

app.use("*", async (c, next) => {
  const allowed = [
    c.env.MAIN_SITE_ORIGIN ?? "http://localhost:5173",
    c.env.PEER_DEMO_ORIGIN ?? "http://localhost:4174",
  ];
  const origin = c.req.header("origin");
  if (origin && !allowed.includes(origin))
    throw new HTTPException(403, { message: "Origin is not allowed." });
  const key = `${origin ?? "no-origin"}:${c.req.path}`;
  const now = Date.now();
  const current = rateCounts.get(key);
  if (current && current.reset > now && current.count >= 120)
    throw new HTTPException(429, {
      message: "Request limit reached. Try again shortly.",
    });
  rateCounts.set(
    key,
    current && current.reset > now
      ? { count: current.count + 1, reset: current.reset }
      : { count: 1, reset: now + 60_000 },
  );
  await next();
  c.header("X-Content-Type-Options", "nosniff");
  c.header("Referrer-Policy", "no-referrer");
  c.header("Cache-Control", "no-store");
});
app.use(
  "*",
  cors({
    origin: (origin, c) =>
      [
        c.env.MAIN_SITE_ORIGIN ?? "http://localhost:5173",
        c.env.PEER_DEMO_ORIGIN ?? "http://localhost:4174",
      ].includes(origin)
        ? origin
        : "",
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type"],
    maxAge: 600,
  }),
);

async function catalog(env: Env) {
  try {
    const db = drizzle(env.DB);
    const ids = await db
      .select({ id: opportunities.id })
      .from(opportunities)
      .limit(1000);
    const indexed = ids
      .map(({ id }) => getOpportunity(id))
      .filter((item) => item !== undefined);
    return indexed.length ? indexed : DEMO_OPPORTUNITIES;
  } catch {
    return DEMO_OPPORTUNITIES;
  }
}

app.get("/health", (c) =>
  c.json({
    status: "ok",
    service: "scholarmesh-api",
    data_mode: "demo-fixtures",
  }),
);
app.get(
  "/opportunities",
  zValidator("query", OpportunityQuerySchema),
  async (c) => {
    const query = c.req.valid("query");
    const all = await catalog(c.env);
    const filtered = listOpportunities({
      q: query.q,
      country: query.country,
      degree: query.degree,
      field: query.field,
    }).filter((record) => all.some((item) => item.id === record.id));
    const start = (query.page - 1) * query.limit;
    return c.json({
      data: filtered.slice(start, start + query.limit),
      page: query.page,
      limit: query.limit,
      total: filtered.length,
      demo: true,
    });
  },
);
app.get("/opportunities/:id", async (c) => {
  const item = (await catalog(c.env)).find(
    (candidate) => candidate.id === c.req.param("id"),
  );
  if (!item)
    return c.json(
      { error: { code: "NOT_FOUND", message: "Opportunity not found." } },
      404,
    );
  return c.json({ data: item, demo: true });
});
app.post(
  "/eligibility/evaluate",
  zValidator("json", EligibilityRequestSchema),
  async (c) => {
    const body = c.req.valid("json");
    const opportunity = (await catalog(c.env)).find(
      (item) => item.id === body.opportunity_id,
    );
    if (!opportunity)
      return c.json(
        { error: { code: "NOT_FOUND", message: "Opportunity not found." } },
        404,
      );
    return c.json({
      data: evaluateEligibility(opportunity, body.profile),
      demo: true,
    });
  },
);
app.post(
  "/funding/compare",
  zValidator("json", FundingCompareRequestSchema),
  async (c) => {
    const body = c.req.valid("json");
    const available = await catalog(c.env);
    const items = body.opportunity_ids.map((id) =>
      available.find((item) => item.id === id),
    );
    if (items.some((item) => !item))
      return c.json(
        {
          error: {
            code: "NOT_FOUND",
            message: "One or more opportunities were not found.",
          },
        },
        404,
      );
    return c.json({
      data: items.map((item) => compareFunding(item!)),
      demo: true,
    });
  },
);
app.post("/sources/check", async (c) => {
  const schema = z.object({ opportunity_id: z.string().min(1).max(100) });
  const parsed = schema.safeParse(await c.req.json().catch(() => null));
  if (!parsed.success)
    return c.json(
      {
        error: {
          code: "INVALID_REQUEST",
          message: "Provide an opportunity_id.",
        },
      },
      400,
    );
  const opportunity = getOpportunity(parsed.data.opportunity_id);
  if (!opportunity)
    return c.json(
      { error: { code: "NOT_FOUND", message: "Opportunity not found." } },
      404,
    );
  return c.json({
    data: {
      opportunity_id: opportunity.id,
      status: opportunity.verification_status,
      last_checked_at: null,
      sources: opportunity.sources,
    },
    demo: true,
  });
});
app.get("/peers", (c) =>
  c.json({
    data: [
      {
        name: "provider_scholarships",
        origin: c.env.PEER_DEMO_ORIGIN ?? "http://localhost:4174",
        purpose: "Fictional provider demo fixtures only",
        consent_required: true,
      },
    ],
    demo: true,
  }),
);
app.get("/admin/import-jobs", async (c) => {
  try {
    const jobs = await drizzle(c.env.DB)
      .select()
      .from(dataImportJobs)
      .limit(20);
    return c.json({ data: jobs });
  } catch {
    return c.json({
      data: [],
      note: "D1 is not initialized in this local session.",
    });
  }
});

app.notFound((c) =>
  c.json({ error: { code: "NOT_FOUND", message: "Route not found." } }, 404),
);
app.onError((error, c) => {
  if (error instanceof HTTPException)
    return c.json(
      { error: { code: `HTTP_${error.status}`, message: error.message } },
      error.status,
    );
  if (error.name === "ZodError")
    return c.json(
      {
        error: {
          code: "INVALID_REQUEST",
          message: "Request validation failed.",
        },
      },
      400,
    );
  return c.json(
    {
      error: {
        code: "INTERNAL_ERROR",
        message: "The request could not be completed.",
      },
    },
    500,
  );
});

export default app;

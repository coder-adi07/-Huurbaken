import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase, MongoConfigError } from "@/lib/mongodb";
import { leadServerSchema } from "@/lib/validations/lead";
import { Lead } from "@/models/Lead";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Simple sliding-window rate limiter per IP (5 requests per 15 minutes)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitStore.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          error: "Too many submissions. Please try again later.",
        },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: "INVALID_JSON",
          error: "Invalid request payload.",
        },
        { status: 400 }
      );
    }

    const parsed = leadServerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          error: "Please check the submitted fields and try again.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Reject spam submissions that fill the hidden honeypot field
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          error: "Submission rejected.",
        },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const createdLead = await Lead.create({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      propertyAddress: parsed.data.propertyAddress,
      postalCode: parsed.data.postalCode,
      city: parsed.data.city,
      propertyType: parsed.data.propertyType,
      residentialUnits: parsed.data.residentialUnits,
      occupancyStatus: parsed.data.occupancyStatus,
      message: parsed.data.message || "",
      privacyConsent: parsed.data.privacyConsent,
      locale: parsed.data.locale,
      status: "new",
    });

    return NextResponse.json(
      {
        ok: true,
        id: createdLead._id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof MongoConfigError) {
      return NextResponse.json(
        {
          ok: false,
          code: "DB_NOT_CONFIGURED",
          error:
            "Lead storage is not configured on the server yet. Please configure MONGODB_URI.",
        },
        { status: 503 }
      );
    }

    console.error("[POST /api/leads] Error saving lead:", {
      name: error instanceof Error ? error.name : "UnknownError",
    });

    return NextResponse.json(
      {
        ok: false,
        code: "INTERNAL_ERROR",
        error: "Unable to process your inquiry right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

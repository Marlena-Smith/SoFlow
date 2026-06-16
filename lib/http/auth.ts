import { createHmac, timingSafeEqual } from "node:crypto";

import { AppError } from "@/lib/http/errors";

const DEFAULT_EXPIRES_IN_SECONDS = 60 * 60 * 24 * 7;
const TOKEN_TYPE = "Bearer";

type JwtPayload = {
  sub: string;
  email: string;
  type: "access";
  iat: number;
  exp: number;
};

type AuthenticatedUser = {
  userId: string;
  email: string;
};

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new AppError("JWT_SECRET is not configured", "CONFIG_ERROR");
  }

  return secret;
}

function getJwtExpiresInSeconds() {
  const raw = process.env.JWT_EXPIRES_IN;
  if (!raw) return DEFAULT_EXPIRES_IN_SECONDS;

  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) {
    throw new AppError("JWT_EXPIRES_IN is invalid", "CONFIG_ERROR");
  }

  return value;
}

function encodeBase64Url(value: string) {
  return Buffer.from(value).toString("base64url");
}

function decodeBase64Url<T>(value: string): T {
  return JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as T;
}

function sign(input: string) {
  return createHmac("sha256", getJwtSecret()).update(input).digest("base64url");
}

function parseToken(token: string) {
  const parts = token.split(".");

  if (parts.length !== 3) {
    throw new AppError("Invalid token format", "UNAUTHORIZED");
  }

  const [encodedHeader, encodedPayload, encodedSignature] = parts;
  const expectedSignature = sign(`${encodedHeader}.${encodedPayload}`);

  const received = Buffer.from(encodedSignature);
  const expected = Buffer.from(expectedSignature);

  if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
    throw new AppError("Invalid token signature", "UNAUTHORIZED");
  }

  const header = decodeBase64Url<{ alg: string; typ: string }>(encodedHeader);

  if (header.alg !== "HS256" || header.typ !== "JWT") {
    throw new AppError("Invalid token header", "UNAUTHORIZED");
  }

  const payload = decodeBase64Url<JwtPayload>(encodedPayload);

  if (payload.type !== "access") {
    throw new AppError("Invalid token type", "UNAUTHORIZED");
  }

  const now = Math.floor(Date.now() / 1000);
  if (payload.exp <= now) {
    throw new AppError("Token has expired", "UNAUTHORIZED");
  }

  return payload;
}

export function signAccessToken(user: AuthenticatedUser) {
  const now = Math.floor(Date.now() / 1000);
  const expiresIn = getJwtExpiresInSeconds();

  const header = {
    alg: "HS256",
    typ: "JWT",
  };

  const payload: JwtPayload = {
    sub: user.userId,
    email: user.email,
    type: "access",
    iat: now,
    exp: now + expiresIn,
  };

  const encodedHeader = encodeBase64Url(JSON.stringify(header));
  const encodedPayload = encodeBase64Url(JSON.stringify(payload));
  const signature = sign(`${encodedHeader}.${encodedPayload}`);

  return {
    accessToken: `${encodedHeader}.${encodedPayload}.${signature}`,
    tokenType: TOKEN_TYPE,
    expiresIn,
  };
}

export function verifyAccessToken(token: string) {
  const payload = parseToken(token);

  return {
    userId: payload.sub,
    email: payload.email,
  };
}

export function getBearerToken(request: Request) {
  const authorization = request.headers.get("authorization");

  if (!authorization) {
    throw new AppError("Missing authorization header", "UNAUTHORIZED");
  }

  const [scheme, token] = authorization.split(" ");

  if (scheme !== TOKEN_TYPE || !token) {
    throw new AppError("Invalid authorization header", "UNAUTHORIZED");
  }

  return token;
}

export function requireAuth(request: Request) {
  const token = getBearerToken(request);
  return verifyAccessToken(token);
}

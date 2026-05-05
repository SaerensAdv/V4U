import { type Request, type Response, type NextFunction } from "express";
import { timingSafeEqual } from "node:crypto";

const ADMIN_TOKEN = process.env.V4U_ADMIN_PASSWORD;

export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (!ADMIN_TOKEN) {
    req.log?.error("V4U_ADMIN_PASSWORD env var not set");
    res
      .status(500)
      .json({ code: "server_misconfigured", message: "Admin auth not set up" });
    return;
  }

  const provided = req.header("x-admin-token") ?? "";
  const a = Buffer.from(provided);
  const b = Buffer.from(ADMIN_TOKEN);

  let ok = false;
  if (a.length === b.length) {
    try {
      ok = timingSafeEqual(a, b);
    } catch {
      ok = false;
    }
  }

  if (!ok) {
    res.status(401).json({ code: "unauthorized", message: "Ongeldig token" });
    return;
  }

  next();
}

import rateLimit from "express-rate-limit";
const limiter = (limit: number) => rateLimit({ windowMs: 15 * 60_000, limit, standardHeaders: "draft-8", legacyHeaders: false, message: { message: "Too many requests. Try again later." } });
export const apiLimiter = limiter(600);
export const authLimiter = limiter(30);

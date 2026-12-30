import request from "supertest";
import { expect, test } from "vitest";
import { app } from "../src/app.js";
test("protected routes need a token", async () => { expect((await request(app).get("/api/posts")).status).toBe(401); });
test("register rejects bad input", async () => { expect((await request(app).post("/api/auth/register").send({ email: "x" })).status).toBe(400); });

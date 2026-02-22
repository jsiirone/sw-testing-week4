import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import express from "express";
import router from "../routes/dogRoutes";
import request from "supertest";
import { Request, Response } from "express";
import * as dogController from "../controllers/dogController";

vi.mock("../controllers/dogController");

describe("Dog API", () => {
  const app = express();
  app.use(express.json());
  app.use("/dogs", router);
  vi.mocked(dogController.getDogImage).mockImplementation(
    async (req: Request, res: Response) => {
      res.status(500).json({
        success: false,
        error: "Failed to fetch dog image: Network error",
      });
    },
  );

  test("GET /api/dogs/random returns 500", async () => {
    const response = await request(app).get("/dogs/random");
    expect(response.status).toBe(500);
    expect(response.body).toHaveProperty("error");
  });
});

import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import request from "supertest";
import express from "express";
import router from "../routes/dogRoutes";
import { Request, Response } from "express";
import * as dogController from "../controllers/dogController";

vi.mock("../controllers/dogController");

describe("Dog routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  test("GET /dogs/random returns a dog", async () => {
    const app = express();
    app.use(express.json());
    app.use("/dogs", router);
    vi.mocked(dogController.getDogImage).mockImplementation(
      async (req: Request, res: Response) => {
        res.status(200).json({
          success: true,
          data: {
            imageUrl: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
            status: "success",
          },
        });
      },
    );

    const res = await request(app).get("/dogs/random").send({});

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      success: true,
      data: {
        imageUrl: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
        status: "success",
      },
    });
  });
});

import { describe, expect, test, vi } from "vitest";
import { getDogImage } from "../controllers/dogController";
import * as dogService from "../services/dogService";

vi.mock("../services/dogService");

const createMockResponse = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const res: any = {};
  res.status = vi.fn().mockReturnThis();
  res.json = vi.fn();
  return res;
};

describe("dogController.getDogImage", () => {
  test("Return response with valid request", async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const req: any = {};
    const res = createMockResponse();
    const payload = {
      imageUrl: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
      status: "success",
    };
    vi.mocked(dogService.getRandomDogImage).mockResolvedValue(payload);

    await getDogImage(req, res);

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      data: {
        imageUrl: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
        status: "success",
      },
    });
  });
});

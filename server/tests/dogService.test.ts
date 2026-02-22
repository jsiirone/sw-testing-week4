import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import * as dogService from "../services/dogService";

describe("dogService.getRandomDogImage", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.resetAllMocks();
  });

  test("Returns random dog image", async () => {
    //const spy = vi.spyOn(dogService, "getRandomDogImage");

    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        message: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
        status: "success",
      }),
    } as Response);

    const result = await dogService.getRandomDogImage();

    expect(result).toEqual({
      imageUrl: "https://images.dog.ceo/breeds/terrier-welsh/lucy.jpg",
      status: "success",
    });
    expect(fetch).toHaveBeenCalledOnce();
  });

  test("Throws error when API call fails", async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500
    } as Response);

    await expect(dogService.getRandomDogImage()).rejects.toThrow(
      "Failed to fetch dog image:",
    );
  });
});

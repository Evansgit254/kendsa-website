import { describe, expect, it } from "vitest";
import { cloudinaryDisplayUrl, isRemoteUrl } from "@/lib/images";

describe("cloudinaryDisplayUrl", () => {
  it("asks Cloudinary for a compressed copy of a plain upload address", () => {
    expect(
      cloudinaryDisplayUrl(
        "https://res.cloudinary.com/demo/image/upload/v1712345678/downloads/poster.jpg",
        1400,
      ),
    ).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_1400/v1712345678/downloads/poster.jpg",
    );
    expect(
      cloudinaryDisplayUrl(
        "https://res.cloudinary.com/demo/image/upload/downloads/poster.jpg",
        800,
      ),
    ).toBe(
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_800/downloads/poster.jpg",
    );
  });

  it("leaves an address that already carries instructions alone", () => {
    const url =
      "https://res.cloudinary.com/demo/image/upload/w_600,f_auto/v1/poster.jpg";
    expect(cloudinaryDisplayUrl(url, 1400)).toBe(url);
  });

  it("leaves other addresses alone", () => {
    for (const url of [
      "/downloads/poster.png",
      "https://example.org/poster.jpg",
      "https://res.cloudinary.com/demo/raw/upload/v1/downloads/form.pdf",
    ]) {
      expect(cloudinaryDisplayUrl(url, 1400)).toBe(url);
    }
  });
});

describe("isRemoteUrl", () => {
  it("tells a full address from a path", () => {
    expect(isRemoteUrl("https://example.org/a.jpg")).toBe(true);
    expect(isRemoteUrl("/downloads/a.jpg")).toBe(false);
  });
});

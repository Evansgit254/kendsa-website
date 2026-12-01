import { describe, expect, it } from "vitest";
import {
  toDownloadFile,
  toNeighbour,
  toNotice,
  toNoticeListItem,
} from "@/lib/data/rows";

const row = {
  id: "42",
  slug: "a-notice",
  title: "A notice",
  category: "Notice",
  summary: null,
  body: "## Heading\n\nThe **body** text.",
  attachment_url: "  ",
  attachment_label: "",
  published_at: new Date("2026-12-04T06:00:00Z"),
  is_published: true,
  updated_at: new Date("2026-12-05T06:00:00Z"),
};

describe("mapping notice rows", () => {
  it("turns dates into ISO strings, whether they arrive as dates or text", () => {
    expect(toNoticeListItem(row).publishedAt).toBe("2026-12-04T06:00:00.000Z");
    expect(
      toNoticeListItem({ ...row, published_at: "2026-12-04T09:00:00+03:00" })
        .publishedAt,
    ).toBe("2026-12-04T06:00:00.000Z");
  });

  it("builds the excerpt from the body when there is no summary", () => {
    expect(toNoticeListItem(row).excerpt).toBe("Heading The body text.");
    expect(toNoticeListItem({ ...row, summary: "Short." }).excerpt).toBe(
      "Short.",
    );
  });

  it("treats a blank attachment as none", () => {
    const notice = toNotice(row);
    expect(notice.attachmentUrl).toBeNull();
    expect(notice.attachmentLabel).toBeNull();
  });

  it("keeps a real attachment and the time of the last change", () => {
    const notice = toNotice({
      ...row,
      attachment_url: "/downloads/poster.jpg",
      attachment_label: "Poster",
    });
    expect(notice.attachmentUrl).toBe("/downloads/poster.jpg");
    expect(notice.attachmentLabel).toBe("Poster");
    expect(notice.updatedAt).toBe("2026-12-05T06:00:00.000Z");
  });

  it("falls back to the published date when there is no change date", () => {
    const { updated_at: _unused, ...withoutChange } = row;
    void _unused;
    expect(toNotice(withoutChange).updatedAt).toBe("2026-12-04T06:00:00.000Z");
  });

  it("maps a neighbour, or the lack of one", () => {
    expect(toNeighbour({ slug: "x", title: "X" })).toEqual({
      slug: "x",
      title: "X",
    });
    expect(toNeighbour(null)).toBeNull();
    expect(toNeighbour(undefined)).toBeNull();
  });
});

describe("mapping download rows", () => {
  it("turns ids into numbers and blank types into none", () => {
    expect(
      toDownloadFile({
        id: "7",
        title: "A form",
        file_url: "/downloads/form.pdf",
        file_type: " ",
        file_size_kb: null,
      }),
    ).toEqual({
      id: 7,
      title: "A form",
      url: "/downloads/form.pdf",
      fileType: null,
      fileSizeKb: null,
    });
  });
});

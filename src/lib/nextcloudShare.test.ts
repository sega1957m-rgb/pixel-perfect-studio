import { describe, expect, it } from "vitest";
import { getNextcloudPlaybackUrl } from "./nextcloudShare";

describe("Nextcloud shared video links", () => {
  it("converts a public share page to its direct download endpoint", () => {
    expect(getNextcloudPlaybackUrl("https://cloud.example/s/abc123"))
      .toBe("https://cloud.example/s/abc123/download");
  });

  it("supports Nextcloud URLs that include index.php", () => {
    expect(getNextcloudPlaybackUrl("https://cloud.example/index.php/s/abc123"))
      .toBe("https://cloud.example/index.php/s/abc123/download");
  });

  it("does not append a second download segment", () => {
    expect(getNextcloudPlaybackUrl("https://cloud.example/s/abc123/download"))
      .toBe("https://cloud.example/s/abc123/download");
  });

  it("rejects insecure or credential-bearing URLs", () => {
    expect(getNextcloudPlaybackUrl("http://cloud.example/s/abc123")).toBeNull();
    expect(getNextcloudPlaybackUrl("https://user:pass@cloud.example/s/abc123")).toBeNull();
  });
});
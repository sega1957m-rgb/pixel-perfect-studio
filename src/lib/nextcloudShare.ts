/** Convert a public Nextcloud share page URL into its direct media endpoint. */
export function getNextcloudPlaybackUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password) return null;

    const path = url.pathname.replace(/\/+$/, "");
    const sharePath = path.match(/^(.*\/(?:index\.php\/)?s\/[^/]+)$/i);
    if (sharePath && !path.endsWith("/download")) {
      url.pathname = `${path}/download`;
    }

    return url.toString();
  } catch {
    return null;
  }
}
export async function shareMosaic(options: {
  title: string;
  text: string;
  url?: string;
}): Promise<"shared" | "copied" | "cancelled"> {
  const url = options.url ?? window.location.href;

  if (navigator.share) {
    try {
      await navigator.share({
        title: options.title,
        text: options.text,
        url,
      });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled";
      }
      throw error;
    }
  }

  const payload = `${options.text}\n${url}`;
  await navigator.clipboard.writeText(payload);
  return "copied";
}

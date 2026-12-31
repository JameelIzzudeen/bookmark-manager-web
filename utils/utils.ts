export function normalizeUrl(input: string): string {
  try {
    const withProto = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    return new URL(withProto).href;
  } catch {
    return ""; // invalid URL
  }
}

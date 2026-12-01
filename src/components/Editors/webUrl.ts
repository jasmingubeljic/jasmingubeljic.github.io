const ALLOWED_PROTOCOLS = ["http:", "https:"];

export function isWebUrl(value: string) {
  if (!URL.canParse(value)) return false;

  return ALLOWED_PROTOCOLS.includes(new URL(value).protocol);
}

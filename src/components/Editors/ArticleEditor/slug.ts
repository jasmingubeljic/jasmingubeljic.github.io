const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COMBINING_MARKS = /[̀-ͯ]/g;
const NON_ALPHANUMERIC_RUNS = /[^a-z0-9]+/g;
const EDGE_HYPHENS = /^-+|-+$/g;

export function slugify(title: string) {
  const lowercaseTitle = title.toLowerCase().replaceAll("đ", "dj");
  const withoutAccents = lowercaseTitle.normalize("NFKD").replace(COMBINING_MARKS, "");
  const hyphenated = withoutAccents.replace(NON_ALPHANUMERIC_RUNS, "-");

  return hyphenated.replace(EDGE_HYPHENS, "");
}

export function isSlugFormatted(slug: string) {
  return SLUG_PATTERN.test(slug);
}

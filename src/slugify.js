// Convert an arbitrary string into a URL-safe slug.
// Pass `separator` to join with something other than '-' (e.g. '_' for snake_case).
export function slugify(input, separator = '-') {
  return String(input)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replaceAll('-', separator);
}

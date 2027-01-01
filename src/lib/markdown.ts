export function markdownToPlainText(markdown: string): string {
  return markdown
    .replace(/^---[\s\S]*?---/, " ")
    .replace(/^\s*(?:import|export)\s.+$/gm, " ")
    .replace(/```[^\n]*\n?/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^ {0,3}(?:-[ \t]*){3,}$/gm, " ")
    .replace(/[#>*_~`|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function makeExcerpt(value: string, maxLength = 160): string | undefined {
  if (!value) return undefined;
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength).trimEnd()}…`;
}

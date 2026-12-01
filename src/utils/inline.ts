import { getPermalink } from '~/utils/permalinks';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Turns the small inline markup used in `src/content/**` into HTML, so copy never
 * contains tags or classes. Use with `set:html`. Input is escaped first.
 *
 *   **bold**        -> strong
 *   *word*          -> accent-coloured, non-italic em
 *   ==phrase==      -> accent colour
 *   `mono`          -> accent colour, monospace
 *   [text](/path)   -> link (internal paths go through getPermalink)
 */
export function inline(text: string): string {
  return escape(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-heading font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="not-italic text-primary">$1</em>')
    .replace(/==(.+?)==/g, '<span class="text-primary">$1</span>')
    .replace(/`(.+?)`/g, '<span class="font-mono text-primary">$1</span>')
    .replace(
      /\[(.+?)\]\((.+?)\)/g,
      (_, label: string, href: string) =>
        `<a class="text-link underline underline-offset-4" href="${href.startsWith('/') ? getPermalink(href) : href}">${label}</a>`
    );
}

/** For headline lines: a line written as `==whole line==` gets the accent on the line's own span. */
export function headlineLine(line: string): { className?: string; html: string } {
  const whole = line.match(/^==(.+)==$/);
  return whole ? { className: 'text-primary', html: inline(whole[1]) } : { html: inline(line) };
}

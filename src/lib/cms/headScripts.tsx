import React from 'react';

interface ParsedTag {
  tag: 'script' | 'meta' | 'link';
  attrs: Record<string, string | boolean>;
  content: string;
}

function parseAttributes(attrString: string): Record<string, string | boolean> {
  const attrs: Record<string, string | boolean> = {};
  const attrRegex = /([a-zA-Z0-9:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let match: RegExpExecArray | null;
  while ((match = attrRegex.exec(attrString)) !== null) {
    const rawName = match[1];
    const value = match[2] ?? match[3] ?? match[4];
    const name = rawName === 'charset' ? 'charSet' : rawName === 'crossorigin' ? 'crossOrigin' : rawName;
    attrs[name] = value !== undefined ? value : true;
  }
  return attrs;
}

export function parseHeadTags(html: string): ParsedTag[] {
  if (!html || !html.trim()) return [];
  const tags: ParsedTag[] = [];

  const tagRegex =
    /<(script|meta|link)\b([^>]*?)(?:\s*\/?>|>([\s\S]*?)<\/\1>)/gi;

  let match: RegExpExecArray | null;
  while ((match = tagRegex.exec(html)) !== null) {
    const tag = match[1].toLowerCase() as ParsedTag['tag'];
    const attrString = match[2] || '';
    const content = match[3] || '';
    tags.push({
      tag,
      attrs: parseAttributes(attrString),
      content,
    });
  }

  return tags;
}

export function renderHeadScripts(html?: string): React.ReactNode {
  if (!html || !html.trim()) return null;
  const parsed = parseHeadTags(html);
  if (parsed.length === 0) return null;

  return parsed.map((item, idx) => {
    const key = `cms-head-${item.tag}-${idx}`;
    if (item.tag === 'meta') {
      return <meta key={key} {...(item.attrs as React.MetaHTMLAttributes<HTMLMetaElement>)} />;
    }
    if (item.tag === 'link') {
      return <link key={key} {...(item.attrs as React.LinkHTMLAttributes<HTMLLinkElement>)} />;
    }
    const scriptProps = item.attrs as React.ScriptHTMLAttributes<HTMLScriptElement>;
    if (item.content.trim()) {
      return (
        <script
          key={key}
          {...scriptProps}
          dangerouslySetInnerHTML={{ __html: item.content }}
        />
      );
    }
    return <script key={key} {...scriptProps} />;
  });
}

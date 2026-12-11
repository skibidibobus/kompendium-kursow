import katex from 'katex';

function renderKatex(expr, display, key) {
  try {
    const html = katex.renderToString(expr, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    });
    return (
      <span
        key={key}
        className={display ? 'katex-block-wrap' : 'katex-inline-wrap'}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <code key={key}>{expr}</code>;
  }
}

function parseTokens(str, allowBold = true) {
  const nodes = [];
  let i = 0;
  let textStart = 0;
  let keyIdx = 0;

  const flushText = (end) => {
    if (end > textStart) {
      nodes.push(<span key={`t-${keyIdx++}`}>{str.slice(textStart, end)}</span>);
    }
  };

  while (i < str.length) {
    // 0a. Fenced code block ```...```
    if (str.startsWith('```', i)) {
      const close = str.indexOf('```', i + 3);
      if (close !== -1) {
        flushText(i);
        const raw = str.slice(i + 3, close);
        const firstNl = raw.indexOf('\n');
        let code = raw;
        if (firstNl !== -1 && /^[a-zA-Z0-9_+#.-]*$/.test(raw.slice(0, firstNl).trim())) {
          code = raw.slice(firstNl + 1);
        }
        code = code.replace(/^\n+|\n+$/g, '');
        nodes.push(
          <pre key={`pre-${keyIdx++}`} className="math-code-block">
            <code>{code}</code>
          </pre>
        );
        i = close + 3;
        textStart = i;
        continue;
      }
    }

    // 0b. Inline code span `...` (keeps $, _, * literal inside code)
    if (str[i] === '`') {
      const close = str.indexOf('`', i + 1);
      if (close !== -1 && !str.slice(i + 1, close).includes('\n')) {
        flushText(i);
        nodes.push(
          <code key={`c-${keyIdx++}`} className="inline-code">
            {str.slice(i + 1, close)}
          </code>
        );
        i = close + 1;
        textStart = i;
        continue;
      }
    }

    // 1. Display math $$...$$
    if (str[i] === '$' && str[i + 1] === '$') {
      const close = str.indexOf('$$', i + 2);
      if (close !== -1) {
        flushText(i);
        nodes.push(renderKatex(str.slice(i + 2, close).trim(), true, `m-${keyIdx++}`));
        i = close + 2;
        textStart = i;
        continue;
      }
    }

    // 2. Inline math $...$
    if (str[i] === '$') {
      const close = str.indexOf('$', i + 1);
      if (close !== -1 && !str.slice(i + 1, close).includes('\n')) {
        flushText(i);
        nodes.push(renderKatex(str.slice(i + 1, close).trim(), false, `m-${keyIdx++}`));
        i = close + 1;
        textStart = i;
        continue;
      }
    }

    // 3. Markdown bold **...**
    if (allowBold && str[i] === '*' && str[i + 1] === '*') {
      const close = str.indexOf('**', i + 2);
      if (close !== -1 && !str.slice(i + 2, close).includes('\n')) {
        flushText(i);
        const inner = str.slice(i + 2, close);
        nodes.push(<strong key={`b-${keyIdx++}`}>{parseTokens(inner, false)}</strong>);
        i = close + 2;
        textStart = i;
        continue;
      }
    }

    // 4. Markdown strikethrough ~~...~~
    if (str[i] === '~' && str[i + 1] === '~') {
      const close = str.indexOf('~~', i + 2);
      if (close !== -1 && close > i + 2 && !str.slice(i + 2, close).includes('\n')) {
        flushText(i);
        const inner = str.slice(i + 2, close);
        nodes.push(
          <del key={`del-${keyIdx++}`} className="math-strike">
            {parseTokens(inner, allowBold)}
          </del>
        );
        i = close + 2;
        textStart = i;
        continue;
      }
    }

    // 5. Markdown italic *...* (single asterisk, avoids spaces around * like 5 * 2)
    if (str[i] === '*' && str[i + 1] !== '*' && str[i + 1] && !/\s/.test(str[i + 1])) {
      let searchFrom = i + 1;
      let close = -1;
      while (searchFrom < str.length) {
        const cand = str.indexOf('*', searchFrom);
        if (cand === -1 || str.slice(i + 1, cand).includes('\n')) break;
        if (str[cand + 1] === '*') {
          searchFrom = cand + 2;
          continue;
        }
        if (cand > i + 1 && !/\s/.test(str[cand - 1])) {
          close = cand;
          break;
        }
        searchFrom = cand + 1;
      }
      if (close !== -1) {
        flushText(i);
        const inner = str.slice(i + 1, close);
        nodes.push(<em key={`em-${keyIdx++}`}>{parseTokens(inner, allowBold)}</em>);
        i = close + 1;
        textStart = i;
        continue;
      }
    }

    i += 1;
  }

  flushText(str.length);
  return nodes;
}

/**
 * Renders text with inline ($...$), display ($$...$$) LaTeX math via KaTeX,
 * inline/fenced code spans (`...`, ```...```), and **bold** markdown emphasis.
 */
export function MathText({ text, className = '' }) {
  if (text === null || text === undefined) return null;
  const str = String(text);
  if (!str.includes('$') && !str.includes('*') && !str.includes('`') && !str.includes('~~')) {
    return className ? <span className={className}>{str}</span> : str;
  }

  const content = parseTokens(str, true);
  return className ? <span className={className}>{content}</span> : <>{content}</>;
}

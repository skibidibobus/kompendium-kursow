import { useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';

/**
 * Renders a formatted code block (C++, Pseudokod CKE, SQL, Excel) with one-click copy.
 */
export function CodeBlock({ code, lang = 'C++', title = '' }) {
  const [copied, setCopied] = useState(false);

  if (!code) return null;

  const handleCopy = async () => {
    try {
      await navigator?.clipboard?.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard errors in SSR or restricted contexts
    }
  };

  return (
    <div className="code-block-card">
      <div className="code-block-head">
        <span className="code-block-meta">
          <Code2 size={14} />
          <span className="code-lang-badge">{lang}</span>
          {title && <span className="code-block-title">{title}</span>}
        </span>
        <button
          type="button"
          className="code-copy-btn"
          onClick={handleCopy}
          aria-label="Kopiuj kod"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Skopiowano' : 'Kopiuj'}</span>
        </button>
      </div>
      <pre className="code-block-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

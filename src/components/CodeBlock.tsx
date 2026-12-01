'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import clsx from 'clsx';

interface CodeBlockProps {
  code: string;
  language?: string;
  children?: React.ReactNode;
}

export default function CodeBlock({ code, language, children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="code-block-wrapper">
      <div className="flex items-center justify-between bg-[#1A1A18] px-5 py-2.5 border-b border-dark-border">
        {language && (
          <span className="font-mono text-xs uppercase tracking-widest text-dark-muted">
            {language}
          </span>
        )}
        <button
          onClick={handleCopy}
          className={clsx(
            'code-copy-btn !static ml-auto flex items-center gap-1.5',
            copied && 'text-emerald-400 border-emerald-400/50'
          )}
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check size={10} /> Copied
            </>
          ) : (
            <>
              <Copy size={10} /> Copy
            </>
          )}
        </button>
      </div>
      <pre className="p-6 overflow-x-auto text-sm leading-relaxed !mt-0">
        <code className={`hljs language-${language || 'text'} text-dark-text`}>
          {children ?? code}
        </code>
      </pre>
    </div>
  );
}

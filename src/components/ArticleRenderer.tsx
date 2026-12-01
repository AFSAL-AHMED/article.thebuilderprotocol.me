'use client';

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import CodeBlock from './CodeBlock';
import { Footnote } from '@/lib/articles';
import { ChevronDown, ChevronUp } from 'lucide-react';
import clsx from 'clsx';

interface ArticleRendererProps {
  body: string;
  footnotes?: Footnote[];
}

function extractTextFromChildren(children: React.ReactNode): string {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(extractTextFromChildren).join('');
  if (React.isValidElement(children) && children.props?.children) {
    return extractTextFromChildren(children.props.children);
  }
  return '';
}

function FootnoteInlineTrigger({
  note,
  isOpen,
  onToggle,
}: {
  note: Footnote;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <span className="inline">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        title={`Margin note ${note.id}: ${note.label}`}
        className={clsx(
          'inline-flex items-center justify-center font-mono text-[11px] leading-none px-1.5 py-0.5 mx-0.5 align-super border transition-colors cursor-pointer',
          isOpen
            ? 'bg-accent text-white border-accent'
            : 'border-accent/50 text-accent hover:bg-accent hover:text-white'
        )}
      >
        {note.id}
      </button>
    </span>
  );
}

export default function ArticleRenderer({ body, footnotes = [] }: ArticleRendererProps) {
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});

  const toggleNote = (id: string) => {
    setOpenNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const footnoteMap = React.useMemo(() => {
    const map: Record<string, Footnote> = {};
    for (const fn of footnotes) {
      map[fn.id] = fn;
    }
    return map;
  }, [footnotes]);

  // Replace [^n] inside paragraph text nodes with interactive expandable triggers + margin note drawer
  const renderParagraphWithFootnotes = (children: React.ReactNode): { nodes: React.ReactNode; matchedIds: string[] } => {
    const matchedIds: string[] = [];

    const transformNode = (node: React.ReactNode, keyPrefix: string): React.ReactNode => {
      if (typeof node === 'string') {
        const parts = node.split(/(\[\^\d+\])/g);
        if (parts.length === 1) return node;
        return parts.map((part, idx) => {
          const match = part.match(/^\[\^(\d+)\]$/);
          if (match) {
            const id = match[1];
            const fn = footnoteMap[id];
            if (fn) {
              if (!matchedIds.includes(id)) matchedIds.push(id);
              return (
                <FootnoteInlineTrigger
                  key={`${keyPrefix}-fn-${idx}`}
                  note={fn}
                  isOpen={!!openNotes[id]}
                  onToggle={() => toggleNote(id)}
                />
              );
            }
          }
          return part;
        });
      }

      if (Array.isArray(node)) {
        return node.map((child, idx) => transformNode(child, `${keyPrefix}-${idx}`));
      }

      if (React.isValidElement(node) && node.props?.children) {
        return React.cloneElement(node, {
          ...node.props,
          key: node.key ?? keyPrefix,
          children: transformNode(node.props.children, `${keyPrefix}-c`),
        });
      }

      return node;
    };

    const nodes = transformNode(children, 'p');
    return { nodes, matchedIds };
  };

  return (
    <div className="article-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeSlug]}
        components={{
          p({ children }) {
            const { nodes, matchedIds } = renderParagraphWithFootnotes(children);
            const activeIds = matchedIds.filter((id) => openNotes[id]);

            return (
              <>
                <p>{nodes}</p>
                {activeIds.length > 0 && (
                  <aside
                    aria-label="Expanded margin note"
                    className="my-5 border-l-2 border-accent bg-border/25 dark:bg-dark-surface/80 px-5 py-4 space-y-3"
                  >
                    {activeIds.map((id) => {
                      const fn = footnoteMap[id];
                      if (!fn) return null;
                      return (
                        <div key={id} className="text-sm font-sans leading-relaxed">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
                              Margin Note [{fn.id}] — {fn.label}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleNote(fn.id)}
                              className="font-mono text-[10px] uppercase tracking-widest text-muted hover:text-ink"
                            >
                              Collapse ×
                            </button>
                          </div>
                          <p className="!mb-0 text-sm text-muted dark:text-dark-text/90 font-sans">
                            {fn.text}
                          </p>
                        </div>
                      );
                    })}
                  </aside>
                )}
              </>
            );
          },
          pre({ children }) {
            const childArray = React.Children.toArray(children);
            const codeEl = childArray[0];
            if (React.isValidElement(codeEl)) {
              const className = (codeEl.props?.className as string) || '';
              const langMatch = className.match(/language-([a-zA-Z0-9_-]+)/);
              const language = langMatch ? langMatch[1] : 'code';
              const rawCode = extractTextFromChildren(codeEl.props?.children).replace(/\n$/, '');
              return (
                <CodeBlock code={rawCode} language={language}>
                  {codeEl.props?.children}
                </CodeBlock>
              );
            }
            return <pre>{children}</pre>;
          },
        }}
      >
        {body}
      </ReactMarkdown>

      {/* Expandable Endnotes / Margin Notes Index */}
      {footnotes.length > 0 && (
        <MarginNotesIndex
          footnotes={footnotes}
          openNotes={openNotes}
          onToggle={toggleNote}
        />
      )}
    </div>
  );
}

function MarginNotesIndex({
  footnotes,
  openNotes,
  onToggle,
}: {
  footnotes: Footnote[];
  openNotes: Record<string, boolean>;
  onToggle: (id: string) => void;
}) {
  const [expandAll, setExpandAll] = useState(true);

  return (
    <section className="mt-12 pt-8 border-t border-border" aria-label="Margin notes and citations">
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-meta uppercase tracking-widest text-muted">
          Margin Notes &amp; Citations ({footnotes.length})
        </span>
        <button
          type="button"
          onClick={() => setExpandAll((v) => !v)}
          className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-accent transition-colors"
        >
          {expandAll ? (
            <>
              Collapse notes <ChevronUp size={12} />
            </>
          ) : (
            <>
              Expand notes <ChevronDown size={12} />
            </>
          )}
        </button>
      </div>

      {expandAll && (
        <ol className="space-y-3 !pl-0 !list-none">
          {footnotes.map((fn) => (
            <li
              key={fn.id}
              className={clsx(
                'border border-border p-4 transition-colors',
                openNotes[fn.id] && 'border-accent bg-accent/5'
              )}
            >
              <button
                type="button"
                onClick={() => onToggle(fn.id)}
                className="w-full text-left flex items-start gap-3"
              >
                <span className="font-mono text-xs text-accent font-semibold shrink-0 mt-0.5">
                  [{fn.id}]
                </span>
                <div className="flex-1">
                  <div className="font-mono text-xs uppercase tracking-wider text-ink dark:text-dark-text font-medium mb-1">
                    {fn.label}
                  </div>
                  <p className="!mb-0 font-sans text-sm text-muted leading-relaxed">{fn.text}</p>
                </div>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

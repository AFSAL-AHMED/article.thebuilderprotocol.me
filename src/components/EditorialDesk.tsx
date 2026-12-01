'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X, Eye, Send, RotateCcw, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CHANNEL_CODES } from '@/lib/articles';
import { useArticles, SimulatedPayload } from '@/context/ArticlesContext';
import clsx from 'clsx';

const DEFAULT_PAYLOAD: SimulatedPayload = {
  title: 'Building Fault-Tolerant Microservices with Circuit Breakers',
  deck: 'A practical guide to implementing the circuit breaker pattern in distributed systems to prevent cascade failures.',
  channel: 'Engineering',
  format: 'Technical Explainer',
  author: {
    name: 'Alex Reinholt',
    handle: 'alex-reinholt',
    role: 'Staff Engineer, Platform',
    bio: 'Alex builds distributed systems and writes about resilience patterns.',
    github: 'areinholt',
    twitter: 'alexreinholt',
  },
  txHash: 'TBP-2026-ENG-0xSIM9F8A21C04E7',
  license: 'CC BY-SA 4.0 — Author-Retained',
  aiDisclosure: 'Human-authored. Code examples machine-verified.',
  tags: ['engineering', 'microservices', 'distributed-systems'],
  pullQuote: "The circuit breaker doesn't fix the downstream service—it protects your system from being dragged down with it.",
  body: `The circuit breaker pattern is one of the most important resilience patterns in distributed systems. When a downstream service starts failing, a naive implementation will keep trying—and failing—on every request, compounding the load on an already-stressed system.

## How Circuit Breakers Work

A circuit breaker has three states: **Closed** (normal operation), **Open** (tripping on failures), and **Half-Open** (testing recovery).[^1]

\`\`\`python
class CircuitBreaker:
    def __init__(self, failure_threshold=5, recovery_timeout=30):
        self.state = 'CLOSED'
        self.failure_count = 0
        self.failure_threshold = failure_threshold
        self.recovery_timeout = recovery_timeout
        self.last_failure_time = None

    def call(self, fn, *args, **kwargs):
        if self.state == 'OPEN':
            if self._should_attempt_reset():
                self.state = 'HALF_OPEN'
            else:
                raise CircuitOpenError('Circuit is OPEN')

        try:
            result = fn(*args, **kwargs)
            self._on_success()
            return result
        except Exception:
            self._on_failure()
            raise
\`\`\`

> The circuit breaker doesn't fix the downstream service—it protects your system from being dragged down with it.

## Production Considerations

In production, you'll want per-endpoint circuit breakers, not a single global one. You'll also want metrics: how often is each breaker tripping? How long are they staying open? These are early warning signals for service degradation.`,
  footnotes: [
    {
      id: '1',
      label: 'State Transition Guard',
      text: 'In concurrent runtimes, transition from OPEN to HALF_OPEN must be guarded by an atomic CAS or single-probe semaphore so only one canary request tests recovery.',
    },
  ],
};

function renderMarkdownPreview(md: string): string {
  return md
    .replace(/^### (.+)$/gm, '<h3 class="font-serif text-xl font-semibold text-ink dark:text-dark-text mt-4 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="font-serif text-2xl font-semibold text-ink dark:text-dark-text mt-6 mb-3 pt-4 border-t-2 border-accent">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="font-serif text-3xl font-semibold text-ink dark:text-dark-text mt-8 mb-4">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
    .replace(/```(\w+)?\n([\s\S]*?)```/gm, '<pre class="bg-[#1A1A18] text-dark-text text-xs p-4 overflow-x-auto my-4 border-l-2 border-accent font-mono leading-relaxed"><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="font-mono text-xs bg-border/50 px-1.5 py-0.5 text-accent">$1</code>')
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-2 border-accent pl-4 py-1 my-4 italic font-serif text-base">$1</blockquote>')
    .replace(/\n\n/g, '</p><p class="mb-3">');
}

export default function EditorialDeskModal() {
  const { isDeskOpen, setDeskOpen, publishArticle, customSlugs, resetCustomArticles } = useArticles();
  const [payloadText, setPayloadText] = useState(() => JSON.stringify(DEFAULT_PAYLOAD, null, 2));
  const [preview, setPreview] = useState<SimulatedPayload | null>(DEFAULT_PAYLOAD);
  const [error, setError] = useState<string | null>(null);
  const [publishedSlug, setPublishedSlug] = useState<string | null>(null);

  if (!isDeskOpen) return null;

  const closeModal = () => {
    setDeskOpen(false);
    if (typeof window !== 'undefined' && window.location.hash === '#editorial-desk') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleParse = () => {
    try {
      const parsed = JSON.parse(payloadText) as SimulatedPayload;
      if (!parsed.title || !parsed.body) {
        setError('Payload must include at least "title" and "body" fields.');
        return;
      }
      setPreview(parsed);
      setError(null);
      setPublishedSlug(null);
    } catch {
      setError('Invalid JSON payload. Please check your syntax.');
    }
  };

  const handlePublish = () => {
    try {
      const parsed = JSON.parse(payloadText) as SimulatedPayload;
      if (!parsed.title || !parsed.body) {
        setError('Payload must include at least "title" and "body" fields.');
        return;
      }
      setPreview(parsed);
      setError(null);
      const created = publishArticle(parsed);
      setPublishedSlug(created.slug);
    } catch {
      setError('Invalid JSON payload. Please check your syntax.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-8 bg-ink/60 dark:bg-black/80 backdrop-blur-xs overflow-y-auto"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-label="Editorial Desk Publish Simulator"
    >
      <div
        className="w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-paper dark:bg-dark-bg border border-ink dark:border-dark-border p-6 lg:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-border">
          <div>
            <div className="channel-kicker mb-2">Editorial Desk // Preview &amp; Ingestion</div>
            <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-ink">
              Publish Simulator (<span className="font-mono text-lg text-accent">submit.thebuilderprotocol.me</span>)
            </h2>
            <p className="text-muted text-sm mt-2 max-w-2xl">
              Inspect or edit an approved contributor JSON payload below. Publishing renders it live onto the
              magazine front page, archive, author dossier, and creates its permanent reader route.
            </p>
          </div>
          <button
            onClick={closeModal}
            className="p-2 border border-border text-muted hover:text-ink hover:border-ink transition-colors shrink-0"
            aria-label="Close Editorial Desk"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* JSON Editor */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="font-mono text-xs uppercase tracking-widest text-muted">
                Approved Manuscript Payload (JSON)
              </label>
              <button
                onClick={() => {
                  setPayloadText(JSON.stringify(DEFAULT_PAYLOAD, null, 2));
                  setPreview(DEFAULT_PAYLOAD);
                  setError(null);
                  setPublishedSlug(null);
                }}
                className="font-mono text-[11px] text-muted hover:text-accent transition-colors"
              >
                Reset Sample JSON
              </button>
            </div>
            <textarea
              value={payloadText}
              onChange={(e) => setPayloadText(e.target.value)}
              className="w-full h-[380px] font-mono text-xs bg-[#141413] text-dark-text border border-dark-border p-5 resize-y focus:outline-none focus:border-accent transition-colors leading-relaxed"
              spellCheck={false}
            />
            {error && (
              <div className="mt-3 font-mono text-xs text-red-600 dark:text-red-400 bg-red-500/10 border border-red-500/30 p-3">
                {error}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <button onClick={handleParse} className="btn-ghost text-xs">
                <Eye size={14} />
                Preview Render
              </button>
              <button
                onClick={handlePublish}
                className={clsx(
                  'btn-accent text-xs',
                  publishedSlug && 'bg-emerald-700 hover:bg-emerald-800'
                )}
              >
                <Send size={14} />
                {publishedSlug ? 'Published Live to Issue' : 'Publish Live to Front Page'}
              </button>
              {customSlugs.length > 0 && (
                <button
                  onClick={() => {
                    resetCustomArticles();
                    setPublishedSlug(null);
                  }}
                  className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-accent transition-colors"
                >
                  <RotateCcw size={12} />
                  Clear Simulated ({customSlugs.length})
                </button>
              )}
            </div>

            {publishedSlug && (
              <div className="mt-4 border border-emerald-700/40 bg-emerald-700/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 size={15} />
                  <span>Live on Front Page &amp; Reader Route created.</span>
                </div>
                <Link
                  href={`/article/${publishedSlug}`}
                  onClick={closeModal}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-accent hover:underline"
                >
                  Open Article <ArrowRight size={12} />
                </Link>
              </div>
            )}
          </div>

          {/* Live Editorial Preview */}
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted mb-2.5">
              Live Typographic Proof
            </div>
            {preview ? (
              <div className="border border-border p-6 h-[380px] overflow-y-auto bg-paper dark:bg-dark-surface">
                <div className="channel-kicker mb-3 text-xs">
                  {CHANNEL_CODES[preview.channel] || 'CH_01'} // {(preview.channel || 'ENGINEERING').toUpperCase()}
                </div>
                <h3 className="font-serif text-2xl font-semibold text-ink leading-tight mb-2">
                  {preview.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-4">{preview.deck}</p>
                <div className="flex flex-wrap gap-3 font-mono text-[11px] text-muted mb-5 pb-4 border-b border-border">
                  <span className="text-ink font-medium">{preview.author?.name}</span>
                  <span>·</span>
                  <span>{preview.format}</span>
                  <span>·</span>
                  <span className="text-accent">{preview.txHash}</span>
                </div>
                <div
                  className="font-serif text-sm text-ink leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: `<p class="mb-3">${renderMarkdownPreview(preview.body || '')}</p>` }}
                />
              </div>
            ) : (
              <div className="border border-dashed border-border h-[380px] flex items-center justify-center">
                <span className="font-mono text-xs text-muted text-center">
                  Click &ldquo;Preview Render&rdquo; to inspect the typographic proof.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

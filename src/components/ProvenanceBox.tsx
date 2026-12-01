import { Article } from '@/lib/articles';
import { Shield, FileText, Copyright, Bot } from 'lucide-react';

export default function ProvenanceBox({ article }: { article: Article }) {
  return (
    <div className="provenance-box dark:bg-dark-surface/50">
      <div className="mb-3 pb-3 border-b border-border">
        <span className="font-mono text-xs uppercase tracking-widest text-accent font-medium">
          TBP Provenance Record
        </span>
      </div>

      <div className="provenance-row">
        <span className="provenance-label flex items-center gap-1.5">
          <Shield size={10} />
          TX Hash
        </span>
        <span className="provenance-value text-xs break-all">{article.txHash}</span>
      </div>

      <div className="provenance-row">
        <span className="provenance-label flex items-center gap-1.5">
          <FileText size={10} />
          Format
        </span>
        <span className="provenance-value">{article.format}</span>
      </div>

      <div className="provenance-row">
        <span className="provenance-label flex items-center gap-1.5">
          <Copyright size={10} />
          License
        </span>
        <span className="provenance-value">{article.license}</span>
      </div>

      <div className="provenance-row">
        <span className="provenance-label flex items-center gap-1.5">
          <Bot size={10} />
          AI Disclosure
        </span>
        <span className="provenance-value">{article.aiDisclosure}</span>
      </div>

      <div className="pt-3 mt-3 border-t border-border">
        <p className="text-muted text-xs leading-relaxed">
          This record was sealed on publication by The Builder Protocol editorial system. 
          The TX hash serves as an immutable identifier for this manuscript version.
        </p>
      </div>
    </div>
  );
}


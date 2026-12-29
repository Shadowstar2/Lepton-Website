import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { EFFECTIVE_DATE } from '../constants';

interface DocumentShellProps {
  badge: string;
  title: string;
  summary: string;
  dateLabel?: string;
  children: ReactNode;
}

export function DocumentShell({
  badge,
  title,
  summary,
  dateLabel = `Last updated: ${EFFECTIVE_DATE}`,
  children,
}: DocumentShellProps) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 sm:px-6 sm:py-16">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 rounded-lg border border-[#323A4A] bg-[#1F2430] px-3.5 py-2 text-[13px] font-medium text-[#E5E7EB] transition-colors hover:border-accent-cyan hover:bg-[#2B3445] hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </Link>

      <header className="mb-10 border-b border-border-subtle pb-8">
        <span className="inline-flex items-center rounded-lg border border-accent-cyan/40 bg-[#102838] px-2.5 py-1 text-xs font-medium text-accent-cyan">
          {badge}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-text-bright sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-muted">{summary}</p>
        <p className="mt-4 font-mono text-xs text-text-dim">{dateLabel}</p>
      </header>

      <div className="space-y-6">{children}</div>
    </div>
  );
}

interface DocSectionProps {
  title: string;
  children: ReactNode;
}

export function DocSection({ title, children }: DocSectionProps) {
  return (
    <section className="rounded-xl border border-border-subtle bg-card p-6">
      <h2 className="text-lg font-semibold tracking-tight text-text-bright">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-text-muted">{children}</div>
    </section>
  );
}

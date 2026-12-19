'use client';

import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export type FaqEntry = { q: string; a: ReactNode };

/** FAQ list with one item open at a time; panels slide open and closed. */
export function FaqAccordion({ items, defaultOpen = 0 }: { items: FaqEntry[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();

  return (
    <div className="faq-list">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        const buttonId = `${base}-button-${i}`;
        return (
          <div key={item.q} className={isOpen ? 'faq-item is-open' : 'faq-item'}>
            <h3 className="faq-heading">
              <button
                id={buttonId}
                type="button"
                className="faq-question"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <ChevronDown size={18} className="faq-chevron" aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className="faq-collapse" inert={!isOpen}>
              <div className="faq-collapse-inner">
                <div className="faq-answer">{item.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

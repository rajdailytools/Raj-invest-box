import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E0EBE4] dark:divide-[#213D32] border-y border-[#E0EBE4] dark:border-[#213D32]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-1">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 py-4 text-left text-[15px] sm:text-base font-semibold text-[#152D27] dark:text-[#ECF6F2] hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#5A6E66] dark:text-[#97AFA5] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#087F5B] dark:text-[#F1D58A]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

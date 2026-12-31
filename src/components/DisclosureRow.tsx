import type {ReactNode} from 'react';
import {Minus, Plus} from 'lucide-react';

interface DisclosureRowProps {
  id?: string;
  index?: string;
  title: string;
  summaryLine?: string;
  children: ReactNode;
}

export function DisclosureRow({
  id,
  index,
  title,
  summaryLine,
  children,
}: DisclosureRowProps) {
  return (
    <details id={id} className="disclosure-row border-b border-[#424242] rounded-none">
      <summary className="cursor-pointer py-6 md:py-8 min-h-[44px] flex items-start justify-between gap-6 text-left text-[#FFFFFF] hover:text-[#C9C9C9] transition-colors duration-[160ms]">
        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 min-w-0 flex-1">
          {index && (
            <span className="type-label tabular-nums text-[#ABABAB] shrink-0 md:w-10">
              {index}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="type-title text-[#FFFFFF]">{title}</h3>
            {summaryLine && (
              <p className="type-body text-[#C9C9C9] mt-2 max-w-[60ch]">
                {summaryLine}
              </p>
            )}
          </div>
        </div>

        <span
          className="shrink-0 w-[44px] h-[44px] -mr-2 -mt-1 inline-flex items-center justify-center text-[#FFFFFF]"
          aria-hidden="true"
        >
          <Plus className="icon-plus w-5 h-5" strokeWidth={1.5} />
          <Minus className="icon-minus w-5 h-5" strokeWidth={1.5} />
        </span>
      </summary>

      <div
        className={`pb-7 md:pb-9 text-[#C9C9C9] ${
          index ? 'md:pl-[72px]' : ''
        }`}
      >
        {children}
      </div>
    </details>
  );
}

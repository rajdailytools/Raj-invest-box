import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ToolDefinition } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
  showCategory?: boolean;
}

export function ToolCard({ tool, showCategory = true }: ToolCardProps) {
  return (
    <Link
      to={tool.path}
      className="group flex flex-col justify-between p-5 rounded-xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] hover:border-[#087F5B]/50 dark:hover:border-[#10A37F]/60 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] dark:focus-visible:ring-[#10A37F]"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <ToolIcon name={tool.iconName} />
          <ArrowUpRight
            className="w-4 h-4 text-[#71827A] dark:text-[#97AFA5] group-hover:text-[#087F5B] dark:group-hover:text-[#F1D58A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
            aria-hidden="true"
          />
        </div>

        {showCategory && (
          <p className="text-xs font-medium text-[#5A6E66] dark:text-[#97AFA5] mb-1">
            {tool.categoryName}
          </p>
        )}

        <h3 className="text-[16px] font-semibold text-[#152D27] dark:text-[#ECF6F2] group-hover:text-[#087F5B] dark:group-hover:text-[#F1D58A] transition-colors mb-2">
          {tool.name}
        </h3>

        <p className="text-sm leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E0EBE4]/70 dark:border-[#213D32]/80 flex items-center justify-between text-xs font-medium text-[#087F5B] dark:text-[#10A37F]">
        <span>Open Calculator</span>
        <span className="font-financial text-[#71827A] dark:text-[#97AFA5] font-normal">
          Free tool
        </span>
      </div>
    </Link>
  );
}

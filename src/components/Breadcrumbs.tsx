import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface Crumb {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 sm:px-0 text-sm text-[#4E9A6E]">
      <ol className="flex flex-wrap items-center gap-1.5 list-none p-0 m-0">
        <li className="flex items-center">
          <Link
            to="/"
            className="flex items-center text-[#4E9A6E] hover:text-[#1F6F4A] transition-colors font-medium"
            title="Return to Home"
          >
            <Home className="w-3.5 h-3.5 mr-1" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center">
              <ChevronRight className="w-3.5 h-3.5 text-[#4E9A6E]/50 mx-1 flex-shrink-0" />
              {item.path && !isLast ? (
                <Link
                  to={item.path}
                  className="text-[#4E9A6E] hover:text-[#1F6F4A] transition-colors font-medium"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#1F6F4A] font-semibold truncate max-w-[240px] sm:max-w-none" aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

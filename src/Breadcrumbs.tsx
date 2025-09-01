import * as React from "react";

export interface Crumb {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: Crumb[];
  separator?: React.ReactNode;
  className?: string;
  linkClassName?: string;
  currentClassName?: string;
  separatorClassName?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  separator = "/",
  className = "flex items-center gap-2 text-sm text-gray-700",
  linkClassName = "text-blue-600 hover:text-blue-800 hover:underline transition",
  currentClassName = "text-gray-500 font-medium",
  separatorClassName = "text-gray-400",
}) => {
  return (
    <nav aria-label="breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;

          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {i > 0 && <span className={separatorClassName}>{separator}</span>}
              {isLast || !item.href ? (
                <span className={currentClassName}>{item.label}</span>
              ) : (
                <a href={item.href} className={linkClassName}>
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;

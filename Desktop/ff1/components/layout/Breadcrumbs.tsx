"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  return (
    <nav className={`flex items-center gap-2 text-[0.65rem] tracking-widest uppercase opacity-70 ${className}`}>
      <Link href="/" className="hover:text-[var(--color-blush)] transition-colors">Home</Link>
      
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-2">
          <ChevronRight size={10} className="opacity-50" />
          {item.href ? (
            <Link href={item.href} className="hover:text-[var(--color-blush)] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="font-bold">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

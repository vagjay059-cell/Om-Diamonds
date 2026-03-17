"use client";

import { useCurrencyStore } from "@/lib/store/currencyStore";
import { formatPrice } from "@/lib/utils";
import { useEffect, useState } from "react";

interface PriceProps {
  amount: number;
  amountMax?: number | null;
  suffix?: string;
  className?: string;
}

export default function Price({ amount, amountMax, suffix, className = "" }: PriceProps) {
  const { selectedCurrency } = useCurrencyStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const renderContent = () => {
    const min = formatPrice(amount, selectedCurrency.code, selectedCurrency.rate);
    const max = amountMax ? formatPrice(amountMax, selectedCurrency.code, selectedCurrency.rate) : null;
    
    return (
      <>
        {max ? `${min} - ${max}` : min}
        {suffix && <span className="ml-1 opacity-80">{suffix}</span>}
      </>
    );
  };

  if (!mounted) {
    // Return formatted USD as fallback during SSR
    const min = formatPrice(amount);
    const max = amountMax ? formatPrice(amountMax) : null;
    return (
      <span className={className}>
        {max ? `${min} - ${max}` : min}
        {suffix && <span className="ml-1 opacity-80">{suffix}</span>}
      </span>
    );
  }

  return (
    <span className={className}>
      {renderContent()}
    </span>
  );
}

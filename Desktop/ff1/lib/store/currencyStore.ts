import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Currency {
  code: string;
  symbol: string;
  rate: number;
  flag_url: string;
}

interface CurrencyStore {
  selectedCurrency: Currency;
  availableCurrencies: Currency[];
  setCurrency: (currency: Currency) => void;
  setAvailableCurrencies: (currencies: Currency[]) => void;
}

export const useCurrencyStore = create<CurrencyStore>()(
  persist(
    (set) => ({
      selectedCurrency: { 
        code: "USD", 
        symbol: "$", 
        rate: 1.0, 
        flag_url: "https://flagcdn.com/w40/us.png" 
      },
      availableCurrencies: [],
      setCurrency: (currency) => set({ selectedCurrency: currency }),
      setAvailableCurrencies: (currencies) => set({ availableCurrencies: currencies }),
    }),
    { name: "diamond-currency" }
  )
);

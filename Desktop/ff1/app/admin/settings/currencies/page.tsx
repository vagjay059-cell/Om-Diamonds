"use client";
import { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminListEditor } from "@/components/admin/AdminListEditor";
import { Globe, DollarSign, Plus, Trash2, RefreshCw } from "lucide-react";
import { Currency } from "@/lib/cms/currencies";
import { fetchCurrencyDetails } from "@/lib/cms/currencyUtils";

export default function AdminCurrenciesPage() {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadCurrencies();
  }, []);

  async function loadCurrencies() {
    setLoading(true);
    const res = await fetch("/api/admin/currencies");
    if (res.ok) setCurrencies(await res.json());
    setLoading(false);
  }

  const handleSave = async () => {
    setSaving(true);
    try {
      for (const c of currencies) {
        const toSave = { ...c };
        if (toSave.id?.startsWith("temp-")) delete (toSave as any).id;
        
        await fetch("/api/admin/currencies", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(toSave),
        });
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      loadCurrencies();
    } catch (err) {
      alert("Failed to save currencies");
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (idx: number) => {
    const item = currencies[idx];
    if (item.id) {
      if (!confirm(`Delete ${item.code}?`)) return;
      const res = await fetch(`/api/admin/currencies/${item.id}?id=${item.id}`, { method: "DELETE" });
      if (!res.ok) return alert("Delete failed");
    }
    setCurrencies(currencies.filter((_, i) => i !== idx));
  };

  const handleRefreshRates = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/currencies/refresh", { method: "POST" });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
        loadCurrencies();
      } else {
        alert("Refresh failed");
      }
    } catch (err) {
      alert("Error refreshing rates");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-sm text-[var(--color-platinum-600)]">Loading currencies…</div>;

  return (
    <div className="p-8 max-w-5xl">
      <AdminPageHeader 
        title="Currency Management"
        description="Manage storefront currencies and USD conversion rates."
        onSave={handleSave}
        saving={saving}
        saved={saved}
        extraActions={
          <button 
            onClick={handleRefreshRates}
            disabled={saving}
            className="px-4 py-2 border border-[var(--color-platinum)] rounded-sm text-[10px] tracking-widest uppercase font-bold hover:bg-[var(--color-ivory)] transition-colors flex items-center gap-2"
          >
            <RefreshCw size={14} className={saving ? "animate-spin" : ""} />
            Refresh All Rates
          </button>
        }
      />

      <div className="mt-8">
        <AdminListEditor
          label="Active Currencies"
          description="USD is the base currency (Rate = 1.0). All other rates are relative to USD."
          items={currencies}
          addButtonLabel="Add Currency"
          onAdd={() => setCurrencies([...currencies, { id: `temp-${Date.now()}`, code: "", symbol: "", rate: 1.0, flag_url: "", is_active: true, is_default: false }])}
          onRemove={handleRemove}
          onReorder={setCurrencies}
          keyExtractor={(c, idx) => c.id || `idx-${idx}`}
          renderItem={(currency, idx) => (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Code</label>
                <input 
                  type="text" 
                  placeholder="USD"
                  value={currency.code} 
                  onChange={async (e) => {
                    const code = e.target.value.toUpperCase();
                    const n = [...currencies];
                    n[idx] = { ...n[idx], code };
                    setCurrencies(n);

                    if (code.length === 3) {
                      const details = await fetchCurrencyDetails(code);
                      const updated = [...n];
                      updated[idx] = { 
                        ...updated[idx], 
                        symbol: details.symbol || updated[idx].symbol,
                        rate: (code === "USD") ? 1 : details.rate,
                        flag_url: details.flag_url || updated[idx].flag_url 
                      };
                      setCurrencies(updated);
                    }
                  }} 
                  className="input-luxury" 
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Symbol</label>
                <input 
                  type="text" 
                  placeholder="$"
                  value={currency.symbol} 
                  onChange={(e) => {
                    const n = [...currencies];
                    n[idx] = { ...n[idx], symbol: e.target.value };
                    setCurrencies(n);
                  }} 
                  className="input-luxury" 
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Rate (to USD)</label>
                <input 
                  type="number" 
                  step="0.0001"
                  value={currency.rate} 
                  onChange={(e) => {
                    const n = [...currencies];
                    n[idx] = { ...n[idx], rate: parseFloat(e.target.value) || 0 };
                    setCurrencies(n);
                  }} 
                  className="input-luxury" 
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Flag URL</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="text" 
                    placeholder="https://..."
                    value={currency.flag_url} 
                    onChange={(e) => {
                      const n = [...currencies];
                      n[idx] = { ...n[idx], flag_url: e.target.value };
                      setCurrencies(n);
                    }} 
                    className="input-luxury flex-1" 
                  />
                  {currency.flag_url && (
                    <div className="w-8 h-6 border border-[var(--color-platinum)] rounded-sm overflow-hidden flex-shrink-0 bg-gray-50 flex items-center justify-center">
                      <img 
                        src={currency.flag_url} 
                        alt="Flag" 
                        className="w-full h-full object-cover"
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}

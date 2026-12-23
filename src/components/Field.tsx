import { ReactNode } from "react";

export const input = "mt-1 min-h-11 w-full rounded-lg border border-white/20 bg-deck px-3 py-2 text-white";

export default function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block font-semibold">
      {label}
      {children}
      {error && <span role="alert" className="text-sm text-saffron">{error}</span>}
    </label>
  );
}

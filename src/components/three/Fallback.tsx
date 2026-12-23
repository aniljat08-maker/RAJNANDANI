import { Truck } from "lucide-react";

export default function Fallback({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="flex h-full flex-col items-center justify-center">
      <Truck className="h-28 w-28 text-saffron" strokeWidth={1} />
      <div className="road" />
    </div>
  );
}

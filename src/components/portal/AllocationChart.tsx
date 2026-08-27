import type { AllocationSlice } from "@/lib/portal/types";

type AllocationChartProps = {
  slices: AllocationSlice[];
};

export default function AllocationChart({ slices }: AllocationChartProps) {
  return (
    <div className="card-elevated p-5">
      <p className="section-label mb-4">Asset allocation</p>
      <div className="mb-4 flex h-3 overflow-hidden rounded-full">
        {slices.map((slice) => (
          <div
            key={slice.label}
            style={{ width: `${slice.pct}%`, backgroundColor: slice.color }}
            title={`${slice.label}: ${slice.pct}%`}
          />
        ))}
      </div>
      <ul className="space-y-2">
        {slices.map((slice) => (
          <li key={slice.label} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-[var(--navy-deep)]">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: slice.color }}
              />
              {slice.label}
            </span>
            <span className="font-semibold text-[var(--navy-brand)]">{slice.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

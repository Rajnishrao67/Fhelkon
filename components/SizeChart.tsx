import Link from "next/link";
import { formatInr, sizeChart } from "@/data/site";

interface SizeChartProps {
  compact?: boolean;
}

export function SizeChart({ compact = false }: SizeChartProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-navy-800">
              <th scope="col" className="px-4 py-3.5 sm:px-5">
                Size (in)
              </th>
              <th scope="col" className="px-4 py-3.5 sm:px-5">
                Dimensions (in)
              </th>
              <th scope="col" className="px-4 py-3.5 sm:px-5">
                Approx. (cm)
              </th>
              <th scope="col" className="px-4 py-3.5 sm:px-5">
                Typical Packing Use
              </th>
              <th scope="col" className="px-4 py-3.5 sm:px-5">
                Listed Pack
              </th>
              {!compact && (
                <th scope="col" className="px-4 py-3.5 text-right sm:px-5">
                  Quote
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sizeChart.map((row) => (
              <tr
                key={row.size}
                className="transition-colors hover:bg-teal-50/40"
              >
                <td className="whitespace-nowrap px-4 py-3.5 font-mono font-semibold text-navy-900 tabular-nums sm:px-5">
                  {row.size}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-700 tabular-nums sm:px-5">
                  {row.inchesLabel}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-slate-600 tabular-nums sm:px-5">
                  {row.cmLabel}
                </td>
                <td className="px-4 py-3.5 text-slate-600 sm:px-5">
                  {row.typicalUse}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-xs sm:px-5">
                  {row.listedPacks && row.startingPrice ? (
                    <div>
                      <span className="font-semibold text-teal-700">
                        From {formatInr(row.startingPrice)}
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        {row.listedPacks}
                      </span>
                    </div>
                  ) : (
                    <span className="text-slate-400">Wholesale quote</span>
                  )}
                </td>
                {!compact && (
                  <td className="whitespace-nowrap px-4 py-3.5 text-right sm:px-5">
                    <Link
                      href={`/contact?size=${encodeURIComponent(row.size)}`}
                      className="text-xs font-semibold text-teal-700 hover:text-teal-600 hover:underline"
                    >
                      Enquire
                    </Link>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 text-xs text-slate-500 sm:px-5">
        Width × length shown in inches. Prices reflect currently listed pack
        rates; additional sizes are available on wholesale quote.
      </div>
    </div>
  );
}

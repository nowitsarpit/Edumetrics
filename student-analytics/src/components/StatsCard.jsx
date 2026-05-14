import CountUp from "react-countup";

export default function StatsCard({ title, value, growth }) {
  const isNumeric = !isNaN(parseFloat(value));
  const growthValue = parseFloat(growth);

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl p-8">
      <p className="text-sm text-slate-400 mb-4">
        {title}
      </p>

      <div className="flex items-center justify-between">
        <h3 className="text-3xl font-semibold tracking-tight">
          {isNumeric ? (
            <CountUp
              end={parseFloat(value)}
              duration={1}
              decimals={value.toString().includes(".") ? 2 : 0}
            />
          ) : (
            value
          )}
        </h3>

        {growth && (
          <span
            className={`text-sm font-medium ${
              growthValue > 0
                ? "text-emerald-400"
                : growthValue < 0
                ? "text-red-400"
                : "text-slate-400"
            }`}
          >
            {growthValue > 0 && "▲ "}
            {growthValue < 0 && "▼ "}
            {growth}
          </span>
        )}
      </div>
    </div>
  );
}

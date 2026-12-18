// Kampala monthly rainfall in mm. World Meteorological Organization,
// worldweather.wmo.int/en/city.html?cityId=1328
const RAIN = [
  ["Jan", 46.2], ["Feb", 61.4], ["Mar", 131.3], ["Apr", 169.0], ["May", 137.5], ["Jun", 65.8],
  ["Jul", 43.3], ["Aug", 86.2], ["Sep", 108.4], ["Oct", 121.1], ["Nov", 139.7], ["Dec", 94.6],
] as const;
const MAX = 169;
const wet = (mm: number) => mm > 100;

/** The hero picture: the kind of chart a learner makes, on real local data. */
export function Rainfall() {
  return (
    <figure className="rounded-2xl border border-line bg-panel p-5 md:p-8">
      <p className="text-xl font-bold text-white md:text-2xl">Kampala has two wet seasons</p>
      <p className="text-base">Average rain each month, in millimetres</p>
      <div className="mt-6 flex h-52 items-end gap-1 sm:gap-2 md:h-64" role="img" aria-label="Bar chart. Rain peaks at 169 mm in April and 140 mm in November, and is lowest in July at 43 mm.">
        {RAIN.map(([month, mm], i) => (
          <div key={month} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center">
            <span className={`text-sm tabular-nums ${wet(mm) ? "font-bold text-white" : "hidden text-mute sm:block"}`}>
              {Math.round(mm)}
            </span>
            <div
              className={`bar mt-1 rounded-t-[3px] ${wet(mm) ? "bg-white" : "bg-[#555]"}`}
              style={{ height: `${(mm / MAX) * 82}%`, animationDelay: `${i * 45}ms` }}
            />
            <span className="mt-2 text-sm">
              <span className="sm:hidden">{month[0]}</span>
              <span className="hidden sm:inline">{month}</span>
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 border-t border-line pt-4 text-base">
        You will make charts like this in weeks 5 to 7: load the data, clean it, find the point and show it.
        <span className="mt-1 block text-sm text-mute">Data: World Meteorological Organization</span>
      </figcaption>
    </figure>
  );
}

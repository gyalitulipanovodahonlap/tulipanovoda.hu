import { activities, awards, photos, type Activity } from "./home-data";

// Shared by the homepage and the matching inner pages.
export function ActivityCards({ items = activities, basis = "flex-[1_1_max(150px,22%)]" }: { items?: Activity[]; basis?: string }) {
  return <div className="flex flex-wrap gap-[clamp(12px,1.3vw,16px)]">
    {items.map((activity) => <div key={activity.title} className={`${activity.color} flex min-h-[clamp(170px,17vw,210px)] ${basis} flex-col justify-between gap-5 rounded-[20px] p-[clamp(16px,2vw,24px)]`}>
      <svg aria-hidden="true" width="68" height="68" viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {activity.circles?.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} />)}
        {activity.paths.map((d) => <path key={d} d={d} />)}
      </svg>
      <div><h3 className="text-[clamp(20px,2vw,25px)] leading-[1.1]">{activity.title}</h3>{activity.note && <p className="mt-1.5 text-base leading-[1.35]">{activity.note}</p>}</div>
    </div>)}
  </div>;
}

export function PhotoGrid() {
  // A lone photo keeps its own proportions; several share a row of equal height.
  const single = photos.length === 1;
  return <div className="flex flex-wrap gap-4">
    {photos.map((photo) => {
      const size = single ? "h-auto max-h-[560px] w-full" : `h-[clamp(210px,28vw,360px)] min-w-0 ${photo.wide ? "flex-[2_1_420px] max-[560px]:basis-full" : "flex-[1_1_260px]"}`;
      return <img key={photo.image} src={`/images/${photo.image}`} alt={photo.alt} loading="lazy" className={`${size} rounded-[20px] object-cover`} />;
    })}
  </div>;
}

const awardGrid = "grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-6";
const awardImage = "block h-[130px] w-full object-contain";

// showNames: a név látható szövegként áll a jelvény alatt, ezért a kép alt szövege üres.
export function AwardBadges({ showNames = false }: { showNames?: boolean }) {
  if (showNames) return <ul role="list" className={`${awardGrid} gap-y-10`}>
    {awards.map(([image, title]) => <li key={image} className="text-center text-lg leading-snug font-bold text-balance">
      <img src={`/images/cimek/${image}.png`} alt="" loading="lazy" className={`${awardImage} mb-3`} />
      {title}
    </li>)}
  </ul>;

  return <div className={`${awardGrid} items-center`}>
    {awards.map(([image, title]) => <img key={image} src={`/images/cimek/${image}.png`} alt={title} loading="lazy" className={awardImage} />)}
  </div>;
}

export default function BrandMarquee() {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 w-screen items-center justify-between px-6">
      <span className="whitespace-nowrap text-xs sm:text-sm font-bold uppercase tracking-[0.3em]">Upcoming Event</span>
      <span className="whitespace-nowrap text-xs sm:text-sm font-bold uppercase tracking-[0.3em]">Upcoming Event</span>
    </div>
  );

  return (
    <div className="relative w-full overflow-hidden py-2" style={{ backgroundColor: '#000000', color: '#F8F4E8' }}>
      <div className="marquee-track flex w-max">
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}

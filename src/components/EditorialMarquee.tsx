const RIBBON_ITEMS = [
  'The Art of Elegance',
  'Contemporary Fashion',
  'Timeless Beauty',
  'Editorial Expressions',
  'Grace in Motion',
  'A Study in Style',
];

export default function EditorialMarquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-zinc-800/80 bg-[#0B0B0E] py-3.5 select-none"
    >
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {RIBBON_ITEMS.map((item) => (
              <div key={`${dup}-${item}`} className="flex items-center">
                <span className="px-6 font-serif text-base italic tracking-wide text-zinc-300">
                  {item}
                </span>
                <span className="text-zinc-600">·</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

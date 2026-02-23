const items = ["Chill garden vibe", "Coffee", "Photobooth", "Tết/Seasonal frames"];

export function SocialProofStrip() {
  return (
    <div className="rounded-2xl border border-sand-200 bg-sand-50 p-4 shadow-soft">
      <ul className="flex flex-wrap justify-center gap-3 text-sm font-medium text-stone-700">
        {items.map((item) => (
          <li key={item} className="rounded-full bg-white px-3 py-1">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

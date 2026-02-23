interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-8 max-w-2xl space-y-3">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss-600">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-bold tracking-tight text-stone-900 md:text-4xl">{title}</h2>
      {description ? <p className="text-base leading-relaxed text-stone-600">{description}</p> : null}
    </div>
  );
}

/** Shared forest-square bulleted list used across ConditionGuide and Results. */
export default function BulletList({
  items,
  className = "mt-3 space-y-2.5",
  itemClassName = "text-[1rem] leading-relaxed",
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
}) {
  return (
    <ul className={className}>
      {items.map((text) => (
        <li key={text} className={`grid grid-cols-[0.9rem_1fr] ${itemClassName}`}>
          <span className="mt-[0.62em] h-[5px] w-[5px] bg-forest" aria-hidden="true" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

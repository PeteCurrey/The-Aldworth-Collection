export default function SectionTag({
  children,
  center = false,
}: {
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3.5 mb-6 font-jost text-[0.65rem] tracking-[0.45em] uppercase text-aged-gold ${
        center ? "justify-center" : ""
      }`}
    >
      <span className="w-8 h-px bg-aged-gold" />
      {children}
    </div>
  );
}

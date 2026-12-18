export function Logo({ className = "text-[1.35rem]" }: { className?: string }) {
  return (
    <span role="img" aria-label="DATAIDEA" className={`inline-flex flex-col items-start font-serif leading-[0.95] text-white ${className}`}>
      <span>DATA</span>
      <span className="rounded-[2px] bg-signal px-[0.1em] text-black">IDEA</span>
    </span>
  );
}

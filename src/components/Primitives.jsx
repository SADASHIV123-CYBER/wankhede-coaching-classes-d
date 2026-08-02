import { useInView } from "../hooks/useMotion";

export default function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const [ref, seen] = useInView();
  return (
    <Tag ref={ref} className={`rv ${seen ? "rv-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** सोनेरी हिऱ्याची नक्षी — विभागांमधील पारंपरिक सजावट */
export function Ornament({ dark = false, className = "" }) {
  const line = dark ? "bg-gold/35" : "bg-maroon/25";
  const dot = dark ? "text-gold" : "text-maroon";
  return (
    <span className={`flex items-center justify-center gap-2.5 ${className}`}>
      <span className={`h-px w-10 ${line}`} />
      <span className={`text-[9px] leading-none ${dot}`}>◆</span>
      <span className={`h-px w-10 ${line}`} />
    </span>
  );
}

export function Kicker({ children, dark = false, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-semibold tracking-wide ${
        dark ? "bg-gold/15 text-gold-light ring-1 ring-gold/30" : "bg-maroon/8 text-maroon ring-1 ring-maroon/15"
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function Shirshak({ kicker, title, upa, dark = false, center = false, className = "" }) {
  return (
    <Reveal className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      {kicker && <Kicker dark={dark}>{kicker}</Kicker>}
      <h2
        className={`mt-5 font-display text-[2.1rem] leading-[1.22] sm:text-[3rem] ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {center && <Ornament dark={dark} className="mt-6" />}
      {upa && (
        <p className={`mt-5 text-[16px] leading-[1.85] ${dark ? "text-cream/70" : "text-ink/70"}`}>{upa}</p>
      )}
    </Reveal>
  );
}

export function Button({ children, href, onClick, variant = "gold", className = "" }) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-md px-7 py-3.5 text-[15px] font-semibold transition-all duration-300";
  const styles = {
    gold: "bg-gold text-ink shadow-[0_10px_30px_-12px_rgba(212,162,76,.9)] hover:bg-gold-light hover:-translate-y-0.5",
    maroon: "bg-maroon text-cream hover:bg-maroon-light hover:-translate-y-0.5",
    outlineLight: "border-2 border-cream/35 text-cream hover:border-gold hover:text-gold",
    outlineDark: "border-2 border-maroon/25 text-maroon hover:border-maroon hover:bg-maroon hover:text-cream",
  };
  const cls = `${base} ${styles[variant]} ${className}`;
  return href ? <a href={href} className={cls}>{children}</a> : <button onClick={onClick} className={cls}>{children}</button>;
}

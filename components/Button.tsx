import Link from "next/link";

const styles = {
  primary: "bg-accent text-ink hover:bg-white",
  dark: "bg-brand-deep text-white hover:bg-brand",
  outline: "border-2 border-white text-white hover:bg-white hover:text-ink",
  outlineDark: "border-2 border-brand-deep text-brand-deep hover:bg-brand-deep hover:text-white",
};

export default function Button({ href, children, variant = "primary", className = "" }: { href: string; children: React.ReactNode; variant?: keyof typeof styles; className?: string }) {
  return (
    <Link href={href} className={`inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-bold transition-colors duration-300 ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}

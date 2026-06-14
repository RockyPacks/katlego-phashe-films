type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const variantStyles = {
    primary: "bg-slate-100 text-black hover:bg-slate-300",
    secondary:
      "border border-slate-500/50 text-slate-100 hover:border-slate-100 hover:bg-slate-100 hover:text-black",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${variantStyles[variant]}`}
    >
      {children}
    </a>
  );
}
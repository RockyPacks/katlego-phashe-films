type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const variantStyles = {
    primary:
      "bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-black dark:hover:bg-slate-300",
    secondary:
      "border border-slate-300 text-slate-900 hover:border-slate-900 hover:bg-slate-900 hover:text-white dark:border-slate-500/50 dark:text-slate-100 dark:hover:border-slate-100 dark:hover:bg-slate-100 dark:hover:text-black",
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

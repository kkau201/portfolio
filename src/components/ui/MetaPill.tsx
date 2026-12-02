interface MetaPillProps {
  children: string;
  className: string;
}

export function MetaPill({ children, className }: MetaPillProps) {
  return (
    <p className={`inline-flex rounded-full px-2.5 py-1 text-[12px] font-normal leading-none ${className}`}>
      {children}
    </p>
  );
}

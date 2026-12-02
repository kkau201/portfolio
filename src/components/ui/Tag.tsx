interface TagProps {
  children: string;
  className?: string;
}

export function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md bg-lime px-2.5 py-1 text-[13px] font-normal text-blueberry ${className}`}
    >
      {children}
    </span>
  );
}

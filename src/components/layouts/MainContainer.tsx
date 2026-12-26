import type { ReactNode } from "react";

function MainContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-h-screen bg-slate-100 ${className}`}>{children}</div>
  );
}

export default MainContainer;

import { ReactNode } from "react";
import { clsx } from "clsx";

interface CodeProps {
  children: ReactNode;
  className?: string;
}

export const Code = ({ children, className, ...other }: CodeProps) => {
  return (
    <code
      
      className="bg-red-300"
      {...other}
    >
      {children}
    </code>
  );
};
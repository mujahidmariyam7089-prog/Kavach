import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "soft" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const buttonVariants = ({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
} = {}) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.005em] transition-colors duration-200 whitespace-nowrap select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]",
    variant === "primary" &&
      "bg-[#466350] text-[#FBF8F3] hover:bg-[#3B5444] border border-transparent",
    variant === "secondary" &&
      "bg-transparent text-[#23302B] border border-[#23302B]/25 hover:border-[#23302B]/55 hover:bg-[#F4EFE6]",
    variant === "soft" &&
      "bg-[#DCE7DE] text-[#23302B] border border-[#A9C1AE]/60 hover:bg-[#CFE0D2]",
    variant === "ghost" &&
      "bg-transparent text-[#23302B] hover:bg-[#F4EFE6] border border-transparent",
    size === "sm" && "px-4 py-2 text-sm min-h-[44px]",
    size === "md" && "px-6 py-2.5 text-[15px]",
    size === "lg" && "px-7 py-3.5 text-[15px] min-h-[48px]",
    className
  );

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  )
);
Button.displayName = "Button";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showWordmark?: boolean;
  className?: string;
}

/**
 * Official KISON SOFTWARE (KS) Logo from /public/assets/images/logo.png.
 */
export function BrandLogo({
  variant = "dark",
  showWordmark = true,
  className,
}: BrandLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#111827]";
  const subColor = variant === "light" ? "text-white/70" : "text-[#6B7280]";

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <span
        className={cn(
          "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg",
          variant === "light" ? "bg-white p-1" : "bg-white border border-[#E5E7EB] p-1"
        )}
      >
        <Image
          src="/assets/images/logo.png"
          alt="KISON SOFTWARE Logo"
          width={36}
          height={36}
          className="h-full w-full object-contain"
          priority
        />
      </span>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "text-base font-bold tracking-[0.06em] uppercase",
              textColor
            )}
          >
            KISON
          </span>
          <span
            className={cn(
              "text-[10px] font-semibold tracking-[0.22em] uppercase mt-0.5",
              subColor
            )}
          >
            SOFTWARE
          </span>
        </span>
      )}
    </span>
  );
}

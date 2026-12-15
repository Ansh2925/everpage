import React from "react";
import Image from "next/image";
import iconSvg from "@/app/icon.svg";

interface BrandMarkProps {
  className?: string;
}

/**
 * Brand logo rendered from src/app/icon.svg.
 */
export function BrandMark({ className = "h-8 w-8" }: BrandMarkProps) {
  return (
    <Image
      src={iconSvg}
      alt=""
      aria-hidden="true"
      width={36}
      height={36}
      className={`${className} rounded-xl object-cover`}
    />
  );
}

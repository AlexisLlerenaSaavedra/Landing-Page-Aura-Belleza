import React from "react";

type BrandProps = {
  variant?: "dark" | "light";
  withWordmark?: boolean;
  className?: string;
  size?: number; // para el isotipo
};

export default function Brand({
  variant = "dark",
  withWordmark = true,
  className = "",
  size = 40,
}: BrandProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#2e2e2e]";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src="/logo-mark.svg"
        width={size}
        height={size}
        alt="Aura Belleza"
        className="rounded-lg"
      />
      {withWordmark && (
        <span className={`font-bold ${textColor} text-xl sm:text-2xl`}>
          Aura Belleza
        </span>
      )}
    </div>
  );
}

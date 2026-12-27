"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export interface AppImageProps extends Omit<ImageProps, "onError" | "src"> {
  src?: ImageProps["src"] | null;
  fallbackVariant?: "light" | "white";
  fallbackClassName?: string;
  fallbackLogoClassName?: string;
  onError?: (e: React.SyntheticEvent<HTMLImageElement, Event>) => void;
}

export function LogoPlaceholder({
  variant = "light",
  className = "",
  fill = true,
  width,
  height,
  logoClassName = "",
}: {
  variant?: "light" | "white";
  className?: string;
  fill?: boolean;
  width?: number | `${number}`;
  height?: number | `${number}`;
  logoClassName?: string;
}) {
  const isWhite = variant === "white";
  const logoSrc = "/brand/soul-horses-logo-full.png";

  const containerClasses = [
    fill ? "absolute inset-0" : "relative inline-flex",
    "flex items-center justify-center overflow-hidden select-none",
    isWhite
      ? "bg-gradient-to-br from-[#27323b] via-[#3898b8] to-[#26323b]"
      : "bg-gradient-to-br from-[#fafbfc] via-[#ffffff] to-[#eef8fc]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inlineStyle =
    !fill && width && height
      ? { width: typeof width === "number" ? `${width}px` : width, height: typeof height === "number" ? `${height}px` : height }
      : undefined;

  return (
    <div className={containerClasses} style={inlineStyle} aria-hidden="true">
      <div className="relative flex w-full flex-col items-center justify-center p-3 text-center transition-transform duration-300">
        <Image
          src={logoSrc}
          alt=""
          width={240}
          height={80}
          className={`max-h-24 w-auto max-w-[80%] object-contain opacity-75 transition-opacity hover:opacity-90 ${logoClassName}`}
          priority={false}
          unoptimized
        />
      </div>
    </div>
  );
}

export function AppImage({
  src,
  ...props
}: AppImageProps) {
  const sourceKey =
    typeof src === "string" ? src : JSON.stringify(src ?? null);

  return <AppImageWithFallback key={sourceKey} src={src} {...props} />;
}

function AppImageWithFallback({
  src,
  alt,
  fallbackVariant = "light",
  fallbackClassName = "",
  fallbackLogoClassName,
  className,
  fill,
  width,
  height,
  onError,
  ...rest
}: AppImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || (typeof src === "string" && !src.trim()) || hasError) {
    return (
      <LogoPlaceholder
        variant={fallbackVariant}
        className={fallbackClassName || className}
        fill={fill}
        width={width}
        height={height}
        logoClassName={fallbackLogoClassName}
      />
    );
  }

  const isUnoptimizedExternal =
    typeof src === "string" &&
    /^https?:\/\//i.test(src) &&
    !src.includes("rihla.premiumasp.net");

  return (
    <Image
      src={src}
      alt={alt || ""}
      className={className}
      fill={fill}
      width={width}
      height={height}
      unoptimized={isUnoptimizedExternal || rest.unoptimized}
      onError={(event) => {
        setHasError(true);
        onError?.(event);
      }}
      {...rest}
    />
  );
}

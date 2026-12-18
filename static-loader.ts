"use client";
import type { ImageLoaderProps } from "next/image";
export default function image({ src, width }: ImageLoaderProps) {
  if (!/^\/images\/[\w-]+\.(?:jpe?g|png|webp)$/i.test(src)) throw Error("Review static asset path");
  return `/optimized/${process.env.USI_IMAGE_REV}/${src.slice(8)}-${width}.webp`;
}

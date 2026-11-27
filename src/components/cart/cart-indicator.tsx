"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";

export default function CartIndicator() {
  const { storageStatus, totalUnits } = useCart();
  const accessibleCount =
    storageStatus === "loading" ? 0 : totalUnits;

  return (
    <Link
      aria-label={`Ver pedido, ${accessibleCount} ${
        accessibleCount === 1 ? "unidad" : "unidades"
      }`}
      className="relative inline-flex h-10 w-10 items-center justify-center text-chocolate transition-colors hover:text-coffee focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee"
      href="/pedido"
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 8H6"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <circle cx="10" cy="20" r="1" fill="currentColor" />
        <circle cx="18" cy="20" r="1" fill="currentColor" />
      </svg>
      {accessibleCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute right-0 top-0 min-w-4 bg-chocolate px-1 text-center text-[9px] leading-4 text-ivory"
        >
          {accessibleCount}
        </span>
      )}
    </Link>
  );
}

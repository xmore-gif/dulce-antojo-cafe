"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/cart-provider";

export default function AddToCartButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const { addItem, storageStatus } = useCart();
  const [confirmationId, setConfirmationId] = useState(0);

  useEffect(() => {
    if (confirmationId === 0) {
      return;
    }

    const timeoutId = window.setTimeout(() => setConfirmationId(0), 1800);
    return () => window.clearTimeout(timeoutId);
  }, [confirmationId]);

  function handleAdd() {
    addItem(productId);
    setConfirmationId((currentId) => currentId + 1);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        aria-label={`Agregar ${productName} al pedido`}
        className="min-h-10 border border-coffee/50 px-4 text-xs font-medium text-chocolate transition-colors hover:border-chocolate hover:bg-beige focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coffee disabled:cursor-wait disabled:opacity-60"
        disabled={storageStatus === "loading"}
        onClick={handleAdd}
        type="button"
      >
        Agregar al pedido
      </button>
      {confirmationId > 0 && (
        <span className="text-xs text-coffee" role="status">
          Agregado al pedido
        </span>
      )}
    </div>
  );
}

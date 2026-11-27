import type { CartItem } from "@/types/cart";

const CART_STORAGE_KEY = "dulce-antojo-cart-v1";
const CART_VERSION = 1;
const STORAGE_ERROR_MESSAGE =
  "No se pudo recuperar o guardar el carrito en este navegador. Los cambios de esta sesión aún se pueden usar, pero podrían perderse al recargar.";

export type CartStorageStatus = "loading" | "ready" | "unavailable";

export type CartSnapshot = {
  items: CartItem[];
  storageStatus: CartStorageStatus;
  storageError: string | null;
};

const SERVER_SNAPSHOT: CartSnapshot = {
  items: [],
  storageStatus: "loading",
  storageError: null,
};

let snapshot = SERVER_SNAPSHOT;
let initialized = false;
const listeners = new Set<() => void>();

function isCartItem(value: unknown): value is CartItem {
  return (
    typeof value === "object" &&
    value !== null &&
    "productId" in value &&
    typeof value.productId === "string" &&
    value.productId.length > 0 &&
    "quantity" in value &&
    typeof value.quantity === "number" &&
    Number.isSafeInteger(value.quantity) &&
    value.quantity > 0
  );
}

function readStoredItems(): CartItem[] {
  const serializedCart = window.localStorage.getItem(CART_STORAGE_KEY);

  if (!serializedCart) {
    return [];
  }

  const parsed: unknown = JSON.parse(serializedCart);
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("version" in parsed) ||
    parsed.version !== CART_VERSION ||
    !("items" in parsed) ||
    !Array.isArray(parsed.items)
  ) {
    throw new Error("El formato guardado del carrito no es válido.");
  }

  const validItems = parsed.items.filter(isCartItem);
  if (validItems.length !== parsed.items.length) {
    throw new Error("Los artículos guardados en el carrito no son válidos.");
  }

  const quantitiesByProduct = new Map<string, number>();
  for (const item of validItems) {
    const quantity = (quantitiesByProduct.get(item.productId) ?? 0) + item.quantity;
    if (!Number.isSafeInteger(quantity)) {
      throw new Error("La cantidad guardada para un producto no es válida.");
    }

    quantitiesByProduct.set(item.productId, quantity);
  }

  return Array.from(quantitiesByProduct, ([productId, quantity]) => ({
    productId,
    quantity,
  }));
}

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function setUnavailable(items: CartItem[], error: unknown) {
  console.error("El almacenamiento local del carrito no está disponible.", error);
  snapshot = {
    items,
    storageStatus: "unavailable",
    storageError: STORAGE_ERROR_MESSAGE,
  };
}

function refreshFromStorage() {
  try {
    snapshot = {
      items: readStoredItems(),
      storageStatus: "ready",
      storageError: null,
    };
  } catch (error) {
    setUnavailable(snapshot.items, error);
  }

  notifyListeners();
}

export function subscribeToCart(listener: () => void) {
  listeners.add(listener);

  const handleStorageChange = (event: StorageEvent) => {
    if (event.key === CART_STORAGE_KEY || event.key === null) {
      refreshFromStorage();
    }
  };
  window.addEventListener("storage", handleStorageChange);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorageChange);
  };
}

export function getCartSnapshot(): CartSnapshot {
  return snapshot;
}

export function getServerCartSnapshot(): CartSnapshot {
  return SERVER_SNAPSHOT;
}

export function initializeCart() {
  if (initialized) {
    return;
  }

  initialized = true;
  try {
    snapshot = {
      items: readStoredItems(),
      storageStatus: "ready",
      storageError: null,
    };
  } catch (error) {
    setUnavailable([], error);
  }

  notifyListeners();
}

function commitItems(items: CartItem[]) {
  if (snapshot.storageStatus === "loading") {
    return;
  }

  try {
    if (snapshot.storageStatus === "ready") {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify({ version: CART_VERSION, items }),
      );
    }

    snapshot = {
      items,
      storageStatus: snapshot.storageStatus,
      storageError: snapshot.storageError,
    };
  } catch (error) {
    setUnavailable(items, error);
  }

  notifyListeners();
}

export function addCartItem(productId: string) {
  const existingItem = snapshot.items.find(
    (item) => item.productId === productId,
  );

  const items = existingItem
    ? snapshot.items.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    : [...snapshot.items, { productId, quantity: 1 }];

  commitItems(items);
}

export function decrementCartItem(productId: string) {
  const items = snapshot.items.flatMap((item) => {
    if (item.productId !== productId) {
      return [item];
    }

    return item.quantity <= 1
      ? []
      : [{ ...item, quantity: item.quantity - 1 }];
  });

  commitItems(items);
}

export function removeCartItem(productId: string) {
  commitItems(snapshot.items.filter((item) => item.productId !== productId));
}

export function clearCartItems() {
  if (snapshot.storageStatus === "loading") {
    return;
  }

  const items: CartItem[] = [];
  try {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({ version: CART_VERSION, items }),
    );
    snapshot = { items, storageStatus: "ready", storageError: null };
  } catch (error) {
    setUnavailable(items, error);
  }

  notifyListeners();
}

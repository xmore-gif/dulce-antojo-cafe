"use client";

import { useState, type FormEvent } from "react";
import { getWhatsAppUrl } from "@/lib/business";
import { formatProductPrice } from "@/lib/pricing";
import type { Product } from "@/types/product";

type FulfillmentMethod = "delivery" | "pickup" | "";
type PaymentMethod = "cash" | "transfer" | "";
type OrderValues = {
  fullName: string;
  phone: string;
  fulfillment: FulfillmentMethod;
  address: string;
  reference: string;
  payment: PaymentMethod;
  notes: string;
};
type OrderField = keyof OrderValues;
type OrderErrors = Partial<Record<OrderField, string>>;
type OrderLine = {
  productId: string;
  quantity: number;
  product?: Product;
};

const initialValues: OrderValues = {
  fullName: "",
  phone: "",
  fulfillment: "",
  address: "",
  reference: "",
  payment: "",
  notes: "",
};

const inputClassName =
  "mt-2 min-h-11 w-full border border-coffee/30 bg-ivory px-3 py-2 text-sm text-chocolate outline-none transition-colors placeholder:text-coffee/60 focus:border-coffee";
const errorClassName = "mt-1 text-xs leading-5 text-chocolate";

function validateOrder(values: OrderValues): OrderErrors {
  const errors: OrderErrors = {};
  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "").length;

  if (!values.fullName.trim()) {
    errors.fullName = "Escribe el nombre de la persona que realiza el pedido.";
  }

  if (!phone) {
    errors.phone = "Escribe un número de teléfono de contacto.";
  } else if (
    !/^\+?[\d\s().-]+$/.test(phone) ||
    phoneDigits < 7 ||
    phoneDigits > 15
  ) {
    errors.phone =
      "Revisa el teléfono. Usa de 7 a 15 dígitos; puedes incluir +, espacios o guiones.";
  }

  if (values.fulfillment !== "delivery" && values.fulfillment !== "pickup") {
    errors.fulfillment = "Selecciona entrega a domicilio o retiro.";
  } else if (values.fulfillment === "delivery" && !values.address.trim()) {
    errors.address = "Escribe la dirección de entrega.";
  }

  if (values.payment !== "cash" && values.payment !== "transfer") {
    errors.payment = "Selecciona un método de pago.";
  }

  return errors;
}

function createOrderMessage(items: OrderLine[], values: OrderValues): string {
  const isDelivery = values.fulfillment === "delivery";
  const fulfillmentLabel = isDelivery ? "Entrega a domicilio" : "Retiro";
  const paymentLabel =
    values.payment === "cash" ? "Efectivo" : "Transferencia bancaria";
  const productLines = items.map(({ product, quantity }) => {
    const price = product ? formatProductPrice(product) : "Precio no disponible";
    return `${product?.name ?? "Producto no disponible"} — ${quantity} — ${price}`;
  });

  return [
    "PEDIDO — DULCE ANTOJO CAFÉ & DESSERTS",
    "",
    "DATOS DEL CLIENTE:",
    `Nombre: ${values.fullName.trim()}`,
    `Teléfono: ${values.phone.trim()}`,
    "",
    "DETALLE DEL PEDIDO:",
    ...productLines,
    "",
    "ENTREGA:",
    `Modalidad: ${fulfillmentLabel}`,
    `Dirección: ${isDelivery ? values.address.trim() : "No aplica (retiro)"}`,
    `Referencia: ${
      isDelivery ? values.reference.trim() || "No especificada" : "No aplica"
    }`,
    "",
    "PAGO:",
    `Método seleccionado: ${paymentLabel}`,
    "",
    "OBSERVACIONES:",
    values.notes.trim() || "Ninguna",
    "",
    "NOTA:",
    "Los precios pendientes se confirmarán por WhatsApp.",
  ].join("\n");
}

function getOrderSignature(values: OrderValues, items: OrderLine[]): string {
  return JSON.stringify({
    values,
    items: items.map(({ productId, quantity, product }) => ({
      productId,
      quantity,
      name: product?.name ?? null,
    })),
  });
}

export default function OrderForm({ items }: { items: OrderLine[] }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<OrderErrors>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [preparedOrder, setPreparedOrder] = useState<{
    signature: string;
    url: string;
  } | null>(null);

  const hasUnavailableProducts = items.some((item) => !item.product);
  const currentSignature = getOrderSignature(values, items);
  const preparedUrl =
    preparedOrder?.signature === currentSignature ? preparedOrder.url : null;

  function updateField<Field extends OrderField>(
    field: Field,
    value: OrderValues[Field],
  ) {
    const nextValues: OrderValues = { ...values, [field]: value };
    setValues(nextValues);

    if (hasAttemptedSubmit) {
      setErrors(validateOrder(nextValues));
    }

    setPreparedOrder(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasAttemptedSubmit(true);

    const nextErrors = validateOrder(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || hasUnavailableProducts) {
      return;
    }

    const url = getWhatsAppUrl(createOrderMessage(items, values));
    setPreparedOrder({ signature: currentSignature, url });
    const whatsappWindow = window.open(url, "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
    }
  }

  return (
    <form
      className="mt-10"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        <div className="space-y-7">
          <div>
            <label
              className="text-sm font-medium text-chocolate"
              htmlFor="order-full-name"
            >
              Nombre completo
            </label>
            <input
              autoComplete="name"
              className={inputClassName}
              id="order-full-name"
              maxLength={100}
              name="fullName"
              onChange={(event) => updateField("fullName", event.target.value)}
              value={values.fullName}
              aria-describedby={errors.fullName ? "order-full-name-error" : undefined}
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && (
              <p className={errorClassName} id="order-full-name-error" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              className="text-sm font-medium text-chocolate"
              htmlFor="order-phone"
            >
              Número de teléfono
            </label>
            <input
              autoComplete="tel"
              className={inputClassName}
              id="order-phone"
              inputMode="tel"
              maxLength={32}
              name="phone"
              onChange={(event) => updateField("phone", event.target.value)}
              type="tel"
              value={values.phone}
              aria-describedby={errors.phone ? "order-phone-error" : undefined}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && (
              <p className={errorClassName} id="order-phone-error" role="alert">
                {errors.phone}
              </p>
            )}
          </div>

          <fieldset
            aria-describedby={errors.fulfillment ? "order-fulfillment-error" : undefined}
            className="space-y-3"
          >
            <legend className="mb-3 text-sm font-medium text-chocolate">
              Modalidad de pedido
            </legend>
            <label className="flex items-center gap-3 text-sm text-coffee">
              <input
                checked={values.fulfillment === "delivery"}
                className="accent-coffee"
                name="fulfillment"
                onChange={() => updateField("fulfillment", "delivery")}
                type="radio"
                value="delivery"
              />
              Entrega a domicilio
            </label>
            <label className="flex items-center gap-3 text-sm text-coffee">
              <input
                checked={values.fulfillment === "pickup"}
                className="accent-coffee"
                name="fulfillment"
                onChange={() => updateField("fulfillment", "pickup")}
                type="radio"
                value="pickup"
              />
              Retiro
            </label>
            {errors.fulfillment && (
              <p
                className={errorClassName}
                id="order-fulfillment-error"
                role="alert"
              >
                {errors.fulfillment}
              </p>
            )}
          </fieldset>

          {values.fulfillment === "delivery" && (
            <div className="space-y-6">
              <div>
                <label
                  className="text-sm font-medium text-chocolate"
                  htmlFor="order-address"
                >
                  Dirección de entrega
                </label>
                <textarea
                  className={`${inputClassName} min-h-24 resize-y`}
                  id="order-address"
                  maxLength={300}
                  name="address"
                  onChange={(event) => updateField("address", event.target.value)}
                  value={values.address}
                  aria-describedby={errors.address ? "order-address-error" : undefined}
                  aria-invalid={Boolean(errors.address)}
                />
                {errors.address && (
                  <p
                    className={errorClassName}
                    id="order-address-error"
                    role="alert"
                  >
                    {errors.address}
                  </p>
                )}
              </div>

              <div>
                <label
                  className="text-sm font-medium text-chocolate"
                  htmlFor="order-reference"
                >
                  Punto de referencia
                  <span className="ml-2 font-normal text-coffee">(opcional)</span>
                </label>
                <input
                  className={inputClassName}
                  id="order-reference"
                  maxLength={200}
                  name="reference"
                  onChange={(event) => updateField("reference", event.target.value)}
                  value={values.reference}
                />
              </div>
            </div>
          )}

          <fieldset
            aria-describedby={errors.payment ? "order-payment-error" : undefined}
            className="space-y-3"
          >
            <legend className="mb-3 text-sm font-medium text-chocolate">
              Método de pago
            </legend>
            <label className="flex items-center gap-3 text-sm text-coffee">
              <input
                checked={values.payment === "cash"}
                className="accent-coffee"
                name="payment"
                onChange={() => updateField("payment", "cash")}
                type="radio"
                value="cash"
              />
              Efectivo
            </label>
            <label className="flex items-center gap-3 text-sm text-coffee">
              <input
                checked={values.payment === "transfer"}
                className="accent-coffee"
                name="payment"
                onChange={() => updateField("payment", "transfer")}
                type="radio"
                value="transfer"
              />
              Transferencia bancaria
            </label>
            {errors.payment && (
              <p
                className={errorClassName}
                id="order-payment-error"
                role="alert"
              >
                {errors.payment}
              </p>
            )}
          </fieldset>

          <div>
            <label
              className="text-sm font-medium text-chocolate"
              htmlFor="order-notes"
            >
              Observaciones
              <span className="ml-2 font-normal text-coffee">(opcional)</span>
            </label>
            <textarea
              className={`${inputClassName} min-h-24 resize-y`}
              id="order-notes"
              maxLength={500}
              name="notes"
              onChange={(event) => updateField("notes", event.target.value)}
              value={values.notes}
            />
          </div>
        </div>

        <aside
          aria-labelledby="order-summary-heading"
          className="h-fit bg-ivory p-6 sm:p-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coffee">
            Antes de continuar
          </p>
          <h3
            className="mt-2 font-display text-2xl text-chocolate"
            id="order-summary-heading"
          >
            Resumen del pedido
          </h3>

          <ul className="mt-5 divide-y divide-coffee/20 border-y border-coffee/20">
            {items.map((item) => (
              <li
                className="flex items-start justify-between gap-4 py-3 text-sm"
                key={item.productId}
              >
                <span className="text-chocolate">
                  {item.product?.name ?? "Producto no disponible"}
                  {item.product && (
                    <span className="mt-1 block text-xs text-coffee">
                      {formatProductPrice(item.product)}
                    </span>
                  )}
                </span>
                <span className="shrink-0 text-coffee">× {item.quantity}</span>
              </li>
            ))}
          </ul>

          {hasUnavailableProducts && (
            <p className="mt-4 text-sm text-chocolate" role="alert">
              Hay productos que ya no están disponibles. Elimínalos del carrito
              antes de continuar.
            </p>
          )}

          <dl className="mt-5 space-y-3 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wide text-coffee">
                Modalidad
              </dt>
              <dd className="mt-1 text-chocolate">
                {values.fulfillment === "delivery"
                  ? "Entrega a domicilio"
                  : values.fulfillment === "pickup"
                    ? "Retiro"
                    : "Por seleccionar"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-coffee">
                Nombre y teléfono
              </dt>
              <dd className="mt-1 break-words text-chocolate">
                {values.fullName.trim() || "Por completar"}
              </dd>
              <dd className="break-words text-chocolate">
                {values.phone.trim() || "Por completar"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-coffee">
                Dirección
              </dt>
              <dd className="mt-1 break-words text-chocolate">
                {values.fulfillment === "pickup"
                  ? "No aplica (retiro)"
                  : values.address.trim() || "Por completar"}
              </dd>
            </div>
            {values.fulfillment === "delivery" && (
              <div>
                <dt className="text-xs uppercase tracking-wide text-coffee">
                  Referencia
                </dt>
                <dd className="mt-1 break-words text-chocolate">
                  {values.reference.trim() || "No especificada"}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-xs uppercase tracking-wide text-coffee">
                Método de pago
              </dt>
              <dd className="mt-1 text-chocolate">
                {values.payment === "cash"
                  ? "Efectivo"
                  : values.payment === "transfer"
                    ? "Transferencia bancaria"
                    : "Por seleccionar"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-coffee">
                Observaciones
              </dt>
              <dd className="mt-1 whitespace-pre-wrap break-words text-chocolate">
                {values.notes.trim() || "Ninguna"}
              </dd>
            </div>
          </dl>

          <p className="mt-6 border-t border-coffee/20 pt-4 text-sm leading-6 text-coffee">
            Los pasteles pendientes se confirman por WhatsApp.
          </p>
        </aside>
      </div>

      <div className="mt-8">
        <button
          className="inline-flex min-h-12 items-center justify-center bg-chocolate px-6 text-sm font-medium text-ivory transition-colors hover:bg-coffee focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coffee"
          type="submit"
        >
          Abrir WhatsApp para enviar el pedido
        </button>
        {preparedUrl && (
          <div className="mt-4 max-w-2xl text-sm leading-6 text-coffee" role="status">
            <p>
              El mensaje está preparado para WhatsApp. Revísalo y envíalo desde
              allí; el negocio confirmará precio y detalles. Si no se abrió una
              pestaña, usa el enlace.
            </p>
            <a
              className="mt-2 inline-flex border-b border-coffee/50 pb-1 text-chocolate hover:border-chocolate"
              href={preparedUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Si no se abrió, vuelve a abrir el mensaje
            </a>
          </div>
        )}
      </div>
    </form>
  );
}

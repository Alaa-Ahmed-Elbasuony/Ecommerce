export type CardBrand = "visa" | "mastercard" | "unknown";

const VISA_PATTERN = /^4/;
const MASTERCARD_PATTERN = /^(5[1-5]|2[2-7])/;

export function detectCardBrand(cardNumber: string): CardBrand {
  const digits = cardNumber.replace(/\D/g, "");

  if (VISA_PATTERN.test(digits)) {
    return "visa";
  }

  if (MASTERCARD_PATTERN.test(digits)) {
    return "mastercard";
  }

  return "unknown";
}

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);

  if (digits.length <= 2) {
    return digits;
  }

  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function formatCvv(value: string): string {
  return value.replace(/\D/g, "").slice(0, 4);
}

export function isValidCardNumber(value: string): boolean {
  const digits = value.replace(/\D/g, "");

  if (digits.length < 13 || digits.length > 16) {
    return false;
  }

  let sum = 0;
  let shouldDouble = false;

  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number.parseInt(digits.charAt(index), 10);

    if (shouldDouble) {
      digit *= 2;

      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

export function isValidExpiry(value: string): boolean {
  const match = value.match(/^(\d{2})\/(\d{2})$/);

  if (!match) {
    return false;
  }

  const month = Number.parseInt(match[1] ?? "0", 10);
  const year = Number.parseInt(match[2] ?? "0", 10);

  if (month < 1 || month > 12) {
    return false;
  }

  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;

  if (year < currentYear) {
    return false;
  }

  if (year === currentYear && month < currentMonth) {
    return false;
  }

  return true;
}

export function isValidCvv(value: string, brand: CardBrand): boolean {
  const digits = value.replace(/\D/g, "");
  const expectedLength = brand === "unknown" ? 3 : 3;

  return digits.length === expectedLength || digits.length === 4;
}

export const CARD_BRAND_LABELS: Record<CardBrand, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  unknown: "",
};

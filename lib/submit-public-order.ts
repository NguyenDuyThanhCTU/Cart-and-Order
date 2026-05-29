import type {
  PublicOrderErrorResponse,
  PublicOrderPayload,
  PublicOrderSuccessResponse,
} from "@/types/public-order";

const FALLBACK_ORDER_API_URL = "http://localhost:3000/api/public/orders";
const FALLBACK_PUBLIC_SITE_KEY = "vincon-Public-Site-Key113";

export async function submitPublicOrder(
  payload: PublicOrderPayload,
): Promise<PublicOrderSuccessResponse> {
  const apiUrl =
    process.env.NEXT_PUBLIC_ORDER_API_URL || FALLBACK_ORDER_API_URL;
  const publicSiteKey =
    process.env.NEXT_PUBLIC_PUBLIC_SITE_KEY || FALLBACK_PUBLIC_SITE_KEY;

  if (!apiUrl) {
    throw new Error("Thieu cau hinh NEXT_PUBLIC_ORDER_API_URL.");
  }

  if (!publicSiteKey) {
    throw new Error("Thieu cau hinh NEXT_PUBLIC_PUBLIC_SITE_KEY.");
  }

  let response: Response;

  try {
    response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-public-site-key": publicSiteKey,
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Khong the ket noi den may chu dat hang. Vui long kiem tra API va thu lai.",
    );
  }

  const contentType = response.headers.get("content-type");
  const data = contentType?.includes("application/json")
    ? ((await response.json()) as
        | PublicOrderSuccessResponse
        | PublicOrderErrorResponse)
    : null;

  if (!response.ok || !data || data.success === false) {
    const errorData = data as PublicOrderErrorResponse | null;
    throw new Error(
      errorData?.message ||
        errorData?.error ||
        "API dat hang tra ve loi. Vui long kiem tra payload va thu lai.",
    );
  }

  return data as PublicOrderSuccessResponse;
}

export function getOrderApiConfig() {
  return {
    apiUrl: process.env.NEXT_PUBLIC_ORDER_API_URL || FALLBACK_ORDER_API_URL,
    publicSiteKey:
      process.env.NEXT_PUBLIC_PUBLIC_SITE_KEY || FALLBACK_PUBLIC_SITE_KEY,
    showDebug: process.env.NEXT_PUBLIC_SHOW_CHECKOUT_DEBUG === "true",
  };
}

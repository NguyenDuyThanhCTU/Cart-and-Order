# Vincon Cart Checkout Storefront

Public storefront demo dung de test module `CART_CHECKOUT` cua he thong SaaS multi-tenant. Project nay khong phai dashboard quan tri, khong co database, khong co auth va khong tich hop payment online.

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- lucide-react
- sonner

## Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Dev server chay o port `3001`:

```bash
http://localhost:3001
```

SaaS API order mac dinh chay o:

```bash
http://localhost:3000/api/public/orders
```

## Environment

`.env.local.example`:

```bash
NEXT_PUBLIC_ORDER_API_URL=http://localhost:3000/api/public/orders
NEXT_PUBLIC_PUBLIC_SITE_KEY=vincon-Public-Site-Key113
NEXT_PUBLIC_STORE_NAME=Vincon Demo Store
NEXT_PUBLIC_SHOW_CHECKOUT_DEBUG=true
```

Tat debug panel bang cach set:

```bash
NEXT_PUBLIC_SHOW_CHECKOUT_DEBUG=false
```

## Demo products

Du lieu san pham nam trong `config/demo-products.ts`.

Muon test order thanh cong, thay cac gia tri:

```ts
catalogItemId: "replace-with-real-catalog-item-id-1"
```

bang ID `CatalogItem` that thuoc Tenant tuong ung voi `NEXT_PUBLIC_PUBLIC_SITE_KEY`.

## Checkout payload

Frontend chi gui:

```json
{
  "customer": {
    "name": "...",
    "phone": "...",
    "email": "...",
    "address": "..."
  },
  "items": [
    {
      "catalogItemId": "...",
      "quantity": 2
    }
  ],
  "paymentMethod": "COD",
  "note": "..."
}
```

Frontend khong gui `price`, `salePrice`, `title`, `thumbnail`, `lineTotal`, `grandTotal` hoac `websiteId`. API server phai tu tinh gia tu `CatalogItem`.

## Test checkout

1. Mo `http://localhost:3001/products`.
2. Them san pham vao gio.
3. Vao `/cart` de kiem tra quantity va estimated total.
4. Vao `/checkout`.
5. Nhap `name`, `phone`, `address`, optional `email`, `note`.
6. Chon payment method.
7. Submit order.
8. Neu API success, cart duoc clear va chuyen sang `/checkout/success`.
9. Neu API error, cart duoc giu nguyen de sua va submit lai.

## Thunder Client

Xem file huong dan: `docs/thunder-client-order-test.md`.

## CORS

Storefront goi API cross-origin tu `http://localhost:3001` sang `http://localhost:3000`. Neu bi CORS, can cau hinh backend allow origin:

```bash
http://localhost:3001
```

Khong can hack frontend de vuot CORS.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

# Thunder Client order API test

## Request

- Method: `POST`
- URL: `http://localhost:3000/api/public/orders`

## Headers

```http
Content-Type: application/json
x-public-site-key: vincon-Public-Site-Key113
```

## Body

```json
{
  "customer": {
    "name": "Nguyen Van A",
    "phone": "0909123456",
    "email": "khach@example.com",
    "address": "123 Duong Test, Can Tho"
  },
  "items": [
    {
      "catalogItemId": "<CATALOG_ITEM_ID>",
      "quantity": 2
    }
  ],
  "paymentMethod": "COD",
  "note": "Giao gio hanh chinh"
}
```

## Expected success

```json
{
  "success": true,
  "message": "Dat hang thanh cong",
  "data": {
    "orderCode": "...",
    "grandTotal": 1000000
  }
}
```

## Error cases

1. Thieu `x-public-site-key`.
2. Sai `x-public-site-key`.
3. `catalogItemId` khong ton tai.
4. `catalogItemId` thuoc Tenant khac.
5. `quantity = 0`.
6. Cart rong.
7. Thieu `customer.name`.
8. Thieu `customer.phone`.
9. Thieu `customer.address`.
10. Email sai dinh dang.

## Notes

Frontend storefront khong gui gia. API backend phai tu tinh gia tu `CatalogItem` cua Tenant tuong ung voi public site key.

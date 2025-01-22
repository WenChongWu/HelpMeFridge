// Item.ts
export interface Item{
  "id": string,
  "amount": number,
  "unit": string,
  "expiresAt": string,
  "location": string,
  "__v": number,
}

export interface createItemResp {
  "message": string,
  "item": Item
}

export interface groceryItemListResp {
  "items": Item[]
}

export interface fridgeItemListResp {
  "items": Item[]
}

export interface allowdUnitsResp {
  "allowedUnits": string[]
}

export interface deletItemResp {
  "message": string,
  "item": Item
}

export type putItemResp = deletItemResp;


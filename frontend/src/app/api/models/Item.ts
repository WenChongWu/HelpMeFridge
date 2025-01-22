// Item.ts
export interface Item{
  "name": string,
  "amount": number,
  "unit": string,
  "expiresAt": string,
  "location": string,
  "_id": string,
  "__v": number,
}

export interface createItemResp {
  "message": string,
  "item": Item
}

export interface groceryItemListResp extends Array<Item> {}

export interface fridgeItemListResp  extends Array<Item> {}

export interface allowdUnitsResp {
  "allowedUnits": string[]
}

export interface deletItemResp {
  "message": string,
  "item": Item
}

export type putItemResp = deletItemResp;


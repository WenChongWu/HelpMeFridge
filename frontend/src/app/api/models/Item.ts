// Item.ts
export interface Item{
  "username": string,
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

export interface allowedUnitsResp {
  "allowedUnits": string[]
}

export interface deleteItemResp {
  "message": string,
  "item": Item
}

export type putItemResp = deleteItemResp;


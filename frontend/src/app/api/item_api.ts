// item_api.ts
import { createItemResp, groceryItemListResp, allowedUnitsResp, deleteItemResp, putItemResp} from './models/Item';
import {getAuthToken} from './user_api';
import { base_url } from './base_api';

export async function createItem(
  name: string,
  amount: number,
  unit: string,
  location: string,
  expiresAt: string = ""
): Promise<createItemResp> {
  const token = getAuthToken();
  const url = `${base_url}/item/create`;

  const body: Record<string, any> = { name, amount, unit, location, expiresAt };/*
  const body = JSON.stringify({ name, amount, unit, expiresAt, location })*/

  const options: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  };

  let response: Response;
  try {
    response = await fetch(url, options);

    const rawResponse = await response.text();
    console.log("Raw response from server:", rawResponse);

    if (!response.ok) {
      let errorResponse;
      try {
        errorResponse = JSON.parse(rawResponse);
      } catch (parseError) {
        console.error("Failed to parse error response as JSON:", rawResponse);
        throw new Error(`Server returned an invalid response: ${rawResponse}`);
      }
      console.error("Error response from server:", errorResponse);
      throw new Error("Failed to create item");
    }

    return JSON.parse(rawResponse) as createItemResp;
  } catch (error) {
    console.error(`Error in createItem: ${error}`);
    throw error;
  }
}

  export async function getGroceryItemList(): Promise<groceryItemListResp> {
    const token = getAuthToken();
    const url = `${base_url}/item/groceryList`;
    const options: RequestInit = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to get grocery items');
    }
    return await response.json() as Promise<groceryItemListResp>;
  } catch (error) {
    console.error(`Error on getGroceryItems: ${error}`);
    throw error;
  }
}

export async function getFridgeItemList(): Promise<groceryItemListResp> {
  const token = getAuthToken();
  const url = `${base_url}/item/fridge`;
  const options: RequestInit = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to get fridge items');
    }
    return await response.json() as Promise<groceryItemListResp>;
  } catch (error) {
    console.error(`Error on getFridgeItems: ${error}`);
    throw error;
  }
}

export async function getAllowedUnits(): Promise<allowedUnitsResp> {
  const token = getAuthToken();
  const url = `${base_url}/item/allowedUnits`;
  const options: RequestInit = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to get allowed units');
    }
    return await response.json() as Promise<allowedUnitsResp>;
  } catch (error) {
    console.error(`Error on getAllowedUnits: ${error}`);
    throw error;
  }
}

export async function deleteItem(id: string): Promise<deleteItemResp> {
  const token = getAuthToken();
  const url = `${base_url}/item/${id}`;
  const options: RequestInit = {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to delete item');
    }
    return await response.json() as Promise<deleteItemResp>;
  } catch (error) {
    console.error(`Error on deleteItem: ${error}`);
    throw error;
  }
}

export async function putItem(id: string, name: string, amount: number, unit: string, location: string, expiresAt: string): Promise<putItemResp> {
  const token = getAuthToken();
  const url = `${base_url}/item/${id}`;
  const options: RequestInit = {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ name, amount, unit, expiresAt, location })
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to update item');
    }
    return await response.json() as Promise<putItemResp>;
  } catch (error) {
    console.error(`Error on putItem: ${error}`);
    throw error;
  }
}

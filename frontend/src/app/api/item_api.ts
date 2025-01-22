// item_api.ts
import { createItemResp, groceryItemListResp, allowdUnitsResp, deletItemResp, putItemResp} from './models/Item';
import {getAuthToken} from './user_api';

const base_url = "http://localhost:3000/api"

export async function createItem(name: string, amount: number, unit: string, expiresAt: string, location: string): Promise<createItemResp> {
  const token = getAuthToken();
  const url = `${base_url}/item`;
  const options: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ name, amount, unit, expiresAt, location })
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to create item');
    }
    return await response.json() as Promise<createItemResp>;
  } catch (error) {
    console.error(`Error on createItem: ${error}`);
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

export async function getAllowedUnits(): Promise<allowdUnitsResp> {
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
    return await response.json() as Promise<allowdUnitsResp>;
  } catch (error) {
    console.error(`Error on getAllowedUnits: ${error}`);
    throw error;
  }
}

export async function deleteItem(id: string): Promise<deletItemResp> {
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
    return await response.json() as Promise<deletItemResp>;
  } catch (error) {
    console.error(`Error on deleteItem: ${error}`);
    throw error;
  }
}

export async function putItem(id: string, amount: number, unit: string, expiresAt: string, location: string): Promise<putItemResp> {
  const token = getAuthToken();
  const url = `${base_url}/item/${id}`;
  const options: RequestInit = {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ amount, unit, expiresAt, location })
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

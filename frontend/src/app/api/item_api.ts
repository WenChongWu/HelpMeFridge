import fetch, { RequestInit } from 'node-fetch';

import { createItemResp, groceryItemListResp, allowdUnitsResp, deletItemResp, putItemResp} from '../models/Item';

const base_url = "http://localhost:3000/api"

export async function createItem(token: string, amount: number, unit: string, expiresAt: string, location: string): Promise<createItemResp> {
  const url = `${base_url}/item`;
  const options: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ amount, unit, expiresAt, location })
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

export async function getGroceryItemList(token: string): Promise<groceryItemListResp> {
  const url = `${base_url}/item/grocery`;
  const options: RequestInit = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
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

export async function getFridgeItemList(token: string): Promise<groceryItemListResp> {
  const url = `${base_url}/item/fridge`;
  const options: RequestInit = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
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

export async function getAllowedUnits(token: string): Promise<allowdUnitsResp> {
  const url = `${base_url}/item/allowedUnits`;
  const options: RequestInit = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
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

export async function deleteItem(token: string, id: string): Promise<deletItemResp> {
  const url = `${base_url}/item/${id}`;
  const options: RequestInit = {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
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

export async function putItem(token: string, id: string, amount: number, unit: string, expiresAt: string, location: string): Promise<putItemResp> {
  const url = `${base_url}/item/${id}`;
  const options: RequestInit = {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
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

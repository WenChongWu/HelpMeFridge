import { createItemResp, groceryItemListResp, allowdUnitsResp, deletItemResp, putItemResp } from './models/Item';
import {base_url, getAuthHeaders} from './base_api';


export async function createItem(amount: number, unit: string, expiresAt: string, location: string): Promise<createItemResp> {
  const url = `${base_url}/item`;
  const options: RequestInit = {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ amount, unit, expiresAt, location }),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create item: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in createItem: ${error}`);
    throw error;
  }
}

export async function getGroceryItemList(): Promise<groceryItemListResp> {
  const url = `${base_url}/item/grocery`;
  const options: RequestInit = {
    method: 'GET',
    headers: getAuthHeaders(),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to get grocery items: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in getGroceryItemList: ${error}`);
    throw error;
  }
}

export async function getFridgeItemList(): Promise<groceryItemListResp> {
  const url = `${base_url}/item/fridge`;
  const options: RequestInit = {
    method: 'GET',
    headers: getAuthHeaders(),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to get fridge items: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in getFridgeItemList: ${error}`);
    throw error;
  }
}

export async function getAllowedUnits(): Promise<allowdUnitsResp> {
  const url = `${base_url}/item/allowedUnits`;
  const options: RequestInit = {
    method: 'GET',
    headers: getAuthHeaders(),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to get allowed units: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in getAllowedUnits: ${error}`);
    throw error;
  }
}

export async function deleteItem(id: string): Promise<deletItemResp> {
  const url = `${base_url}/item/${id}`;
  const options: RequestInit = {
    method: 'DELETE',
    headers: getAuthHeaders(),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to delete item: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in deleteItem: ${error}`);
    throw error;
  }
}

export async function putItem(id: string, amount: number, unit: string, expiresAt: string, location: string): Promise<putItemResp> {
  const url = `${base_url}/item/${id}`;
  const options: RequestInit = {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ amount, unit, expiresAt, location }),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to update item: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in putItem: ${error}`);
    throw error;
  }
}

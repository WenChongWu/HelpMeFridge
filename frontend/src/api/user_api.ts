import { getProfileResp, loginUserResp, registerUserResp } from './models/User';
import {base_url} from './base_api';

export async function registerUser(username: string, email: string, password: string): Promise<registerUserResp> {
  const url = `${base_url}/register`;
  const options: RequestInit = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Register failed: ${errorText}`);
    }
    const responseJSON: registerUserResp = await response.json();
    setAuthToken(responseJSON.token);
    return responseJSON;
  } catch (error) {
    console.error(`Error in registerUser: ${error}`);
    throw error;
  }
}

export async function loginUser(email: string, password: string): Promise<loginUserResp> {
  const url = `${base_url}/login`;
  const options: RequestInit = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Login failed: ${errorText}`);
    }
    const responseJSON: loginUserResp = await response.json();
    setAuthToken(responseJSON.token);
    return responseJSON;
  } catch (error) {
    console.error(`Error in loginUser: ${error}`);
    throw error;
  }
}

export async function getUserInfo(): Promise<getProfileResp> {
  const token = getAuthToken();
  const url = `${base_url}/profile`;
  const options: RequestInit = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch user info: ${errorText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error in getUserInfo: ${error}`);
    throw error;
  }
}

// Token management
export function getAuthToken(): string {
  return localStorage.getItem('authToken') || '';
}

export function setAuthToken(token: string): void {
  localStorage.setItem('authToken', token);
}

export function deleteAuthToken(): void {
  localStorage.removeItem('authToken');
}

// Utility for headers
function getAuthHeaders(): HeadersInit {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

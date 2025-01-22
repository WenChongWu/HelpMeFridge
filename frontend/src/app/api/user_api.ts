//user_api.ts
import {getProfileResp, loginUserResp, registerUserResp} from './models/User';

const base_url = "http://localhost:3000/api"

export async function registerUser(username: string, email: string, password: string): Promise<registerUserResp> {
  const url = `${base_url}/register`;
  const options: RequestInit = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password })
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to register user');
    }
    const responseJSON = await response.json() as registerUserResp;
    setAuthToken(responseJSON.token);
    return responseJSON;
  } catch (error) {
    console.error(`Error on registerUser: ${error}`);
    throw error;
  }
}

export async function loginUser(email: string, password: string): Promise<loginUserResp> {
  const url = `${base_url}/login`;
  const options: RequestInit = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to login user');
    }
    const responseJSON = await response.json() as registerUserResp;
    setAuthToken(responseJSON.token);
    return responseJSON;
  } catch (error) {
    console.error(`Error on loginUser: ${error}`);
    throw error;
  }
}


export async function getUserInfo(token: string): Promise<getProfileResp> {
  const url = `${base_url}/profile`;
  const options: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to get user info');
    }
    return await response.json() as Promise<getProfileResp>;
  } catch (error) {
    console.error(`Error on getUserInfo: ${error}`);
    throw error;
  }
}

export function getAuthToken(): string {
  const authToken = localStorage.getItem('authToken');
  if (!authToken) {
    console.log('Authentication token is missing. Please log in.');
    return "";
  } else {
    return authToken;
  }
}

export function setAuthToken(token: string): void {
  localStorage.setItem('authToken', token);
}

export function deleteAuthToken(): void {
  localStorage.removeItem('authToken');
}





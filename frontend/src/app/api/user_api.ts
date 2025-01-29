//user_api.ts
import {getProfileResp, loginUserResp, registerUserResp} from './models/User';
import { base_url } from './base_api';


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
    setAuthData(responseJSON.token, responseJSON.user.username, responseJSON.user.email);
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
    setAuthData(responseJSON.token, responseJSON.user.username, responseJSON.user.email);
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
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to get user info');
    }
    return await response.json() as Promise<getProfileResp>;
  } catch (error) {
    console.error(`Error on getUserInfo: ${error}`);
    throw error;
  }
}

function getFromLocalStorage(key: string, errorMessage: string): string {
  const value = localStorage.getItem(key);
  if (!value) {
    console.log(errorMessage);
    return "";
  }
  return value;
}

export function getAuthToken(): string {
  return getFromLocalStorage(
    'authToken',
    'Authentication token is missing. Please log in.'
  );
}

export function getUsername(): string {
  return getFromLocalStorage(
    'username',
    'Username is missing. Please log in.'
  );
}

export function getEmail(): string {
  return getFromLocalStorage(
    'email',
    'Email is missing. Please log in.'
  );
}

export function setAuthData(token: string, username: string, email: string): void {
  localStorage.setItem('authToken', token);
  localStorage.setItem('username', username);
  localStorage.setItem('email', email);
}

export function deleteAuthData(): void {
  localStorage.removeItem('authToken');
  localStorage.removeItem('username');
  localStorage.removeItem('email');
}





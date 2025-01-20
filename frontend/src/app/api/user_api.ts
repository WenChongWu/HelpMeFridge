import fetch, { RequestInit, Response } from 'node-fetch';
import {getProfileResp, loginUserResp, registerUserResp} from '../models/User';


const base_url = "http://localhost:3000/api"

// * This is not a good practice, but for the sake of simplicity, we will use it
// * For cookie, we need to restructure the code to use the cookie library
// * For now, we will use this global variable
let authToken: string = '';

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
    authToken = responseJSON.token;
    return await response.json() as Promise<registerUserResp>;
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
    authToken = responseJSON.token;
    return await response.json() as Promise<registerUserResp>;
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

export function getAuthToken(): string{
  return authToken || '';
}

export function deleteAuthToken(): void {
  authToken = '';
}




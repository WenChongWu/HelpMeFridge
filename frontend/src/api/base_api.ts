import {AuthService} from './auth.service';

export const base_url = "http://localhost:3000/api";

export const authService = new AuthService();

export function getAuthHeaders(): HeadersInit {
  return authService.getAuthHeaders();
}

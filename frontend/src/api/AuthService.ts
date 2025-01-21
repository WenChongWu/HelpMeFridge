import { Injectable } from "@angular/core";
import { CookieService } from "ngx-cookie-service";

@Injectable({
  providedIn: 'root',
})

export class AuthService{
  private readonly TOKEN_KEY = 'authToken';

  constructor(private cookieService: CookieService) {}

  // set Token in cookie
  setToken(token: string): void {
    this.cookieService.set(this.TOKEN_KEY, token, {
      path: '/',
      sameSite: 'Strict',
      expires: 1
    });
  }

  getToken(): string | null{
    return this.cookieService.get(this.TOKEN_KEY);
  }

  clearToken(): void {
    this.cookieService.delete(this.TOKEN_KEY, '/');
  }
}

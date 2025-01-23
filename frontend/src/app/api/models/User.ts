// User.ts
export interface User {
  "id": string,
  "username": string,
  "email": string
}

export interface registerUserResp {
  "message": string,
  "token": string,
  "user": User
}

export type loginUserResp = registerUserResp;

export interface getProfileResp {
  "message": string,
  "user": User
}

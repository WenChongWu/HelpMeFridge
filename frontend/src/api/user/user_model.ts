export interface user {
  "id": string,
  "username": string,
  "email": string
}

export interface registerUserResp {
  "message": string,
  "token": string,
  "user": user
}

export type loginUserResp = registerUserResp;

export interface getProfileResp {
  "message": string,
  "user": user
}

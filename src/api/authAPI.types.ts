// noinspection JSUnusedGlobalSymbols


export type GetAuthMeRequest = void
export type GetAuthMeResponse = AuthUserPayload

export type PostAuthLoginRequest = {
    username: string,
    password: string,
} & AuthExpiresPayload
export type PostAuthLoginResponse = AuthUserPayload & AuthTokenPayload

export type PostAuthRefreshRequest = {
    refreshToken: string,
} & AuthExpiresPayload
export type PostAuthRefreshResponse = AuthTokenPayload

export type PostAuthLogoutRequest = void
export type PostAuthLogoutResponse = {message: string}

export type AuthExpiresPayload = {
    expiresInMins?: number,
}

export type AuthTokenPayload = {
    "accessToken": string,
    "refreshToken": string,
}

export type AuthUserPayload = {
    "id": number,
    "username": string,
    "email": string,
    "firstName": string,
    "lastName": string,
    "gender"?: string,
    "image"?: string,
}

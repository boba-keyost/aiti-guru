import type {AuthTokenPayload} from "~/api/authAPI.types";

export interface AuthState extends AuthTokenPayload {
    state?: string,
    initialized?: boolean,
}
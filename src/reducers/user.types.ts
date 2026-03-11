import type {AuthUserPayload} from "~/api/authAPI.types";

export interface UserState extends AuthUserPayload {
    state?: string,
    initialized?: boolean,
}
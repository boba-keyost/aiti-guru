import {createSelector, createSlice} from "@reduxjs/toolkit";
import {authAPI} from "~/api/authAPI";
import type {AuthTokenPayload} from "~/api/authAPI.types";
import {AUTH_STATE_LOADED, AUTH_STATE_LOADING} from "~/constants/Auth";
import {REDUCER_AUTH_LOCAL, REDUCER_AUTH_SESSION} from "~/constants/Reducers";
import type {AuthState} from "./auth.types";
import user from "./user";

export const initialState: AuthState = {
    state: "",
    accessToken: "",
    refreshToken: "",
};

export function createAuthSlice(name: string) {
    return createSlice({
        name,
        initialState,
        reducers: {
            init: (state) => ({
                ...state,
                initialized: true,
            }),
            clear: (state) => ({
                ...state,
                accessToken: "",
                refreshToken: "",
            }),
            fill: (state, {payload: {accessToken, refreshToken}}: {payload: AuthTokenPayload}) => ({
                ...state,
                accessToken,
                refreshToken
            })
        },
        extraReducers: builder => {
            builder.addCase(
                user.actions.logout,
                () => initialState
            );
            builder.addMatcher(
                authAPI.endpoints.postAuthLogin.matchPending,
                (state) => {
                    return {
                        ...state,
                        state: AUTH_STATE_LOADING
                    };
                }
            );
            builder.addMatcher(
                authAPI.endpoints.postAuthLogin.matchFulfilled,
                (state, {payload: user}) => {
                    return {
                        ...state,
                        ...(user || {}),
                        state: AUTH_STATE_LOADED,
                    };
                }
            );
            builder.addMatcher(
                authAPI.endpoints.postAuthLogin.matchRejected,
                (state, {payload}) => {
                    const errorPayload = payload as {status: number};
                    return errorPayload && errorPayload.status && [400, 401].includes(errorPayload.status) ? initialState : state;
                }
            );
            builder.addMatcher(
                authAPI.endpoints.postAuthLogout.matchFulfilled,
                () => initialState
            );
        },
        selectors: {
            getAccessToken: state => state.accessToken,
            getRefreshToken: state => state.refreshToken,
            getTokens: createSelector(
                [(state: AuthState) => state.accessToken, (state: AuthState) => state.refreshToken],
                (accessToken: string, refreshToken: string) => ({accessToken, refreshToken})
            )
        }
    })
}

export const localAuthSlice = createAuthSlice(REDUCER_AUTH_LOCAL);
export const sessionAuthSlice = createAuthSlice(REDUCER_AUTH_SESSION);

export const {init: localInit, fill: localFill, clear: localClear} = localAuthSlice.actions;
export const {init: sessionInit, fill: sessionFill, clear: sessionClear} = sessionAuthSlice.actions;

export const {getAccessToken: getLocalAccessToken, getRefreshToken: getLocalRefreshToken, getTokens: getLocalTokens} = localAuthSlice.selectors;
export const {getAccessToken: getSessionAccessToken, getRefreshToken: getSessionRefreshToken, getTokens: getSessionTokens} = sessionAuthSlice.selectors;

function reduceTokens(...tokens: string[]): string {
    let ret = "";
    for (const t of tokens) {
        if (t !== "") {
            ret = t
            break
        }
    }

    return ret
}

export const getAccessToken = createSelector(
    [getLocalAccessToken, getSessionAccessToken],
    reduceTokens
)
export const getRefreshToken = createSelector(
    [getLocalRefreshToken, getSessionRefreshToken],
    reduceTokens
)
export const getTokens = createSelector(
    [getLocalTokens, getSessionTokens],
    (localTokens, sessionTokens) => {
        return {
            accessToken: reduceTokens(localTokens.accessToken, sessionTokens.accessToken),
            refreshToken: reduceTokens(sessionTokens.accessToken, sessionTokens.accessToken),
        }
    }
)
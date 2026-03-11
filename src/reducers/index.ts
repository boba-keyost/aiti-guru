import {combineSlices} from "@reduxjs/toolkit";
import type {Reducer} from "redux";
import {createTransform, persistReducer} from "redux-persist";
import localStorage from 'redux-persist/lib/storage';
import sessionStorage from 'redux-persist/lib/storage/session';
import {authAPI} from "~/api/authAPI";
import {productsAPI} from "~/api/productsAPI";
import {REDUCER_AUTH_LOCAL, REDUCER_USER} from "~/constants/Reducers";
import type {AuthState} from "~/reducers/auth.types";
import type {UserState} from "~/reducers/user.types";
import appSlice from "./app";
import {localAuthSlice, sessionAuthSlice} from "./auth";
import userSlice from "./user";

const auth = persistReducer(
    {
        key: "auth",
        storage: sessionStorage,
        transforms: [createTransform(
            (inboundState, key) => {
                return key === "initialized" ? undefined : inboundState;
            },
            // transform state being rehydrated
            (outboundState, key) => {
                return key === "initialized" ? undefined : outboundState;
            }
        )]
    },
    sessionAuthSlice.reducer,
)

export const rootReducer = persistReducer(
    {
        key: "root",
        whitelist: [REDUCER_USER, REDUCER_AUTH_LOCAL],
        storage: localStorage,
        transforms: [createTransform<UserState | AuthState, UserState | AuthState>(
            (inboundState, key) => {
                return key === REDUCER_USER || key === REDUCER_AUTH_LOCAL ? {
                    ...inboundState,
                    initialized: undefined
                } : inboundState;
            },
            // transform state being rehydrated
            (outboundState, key) => {
                return key === REDUCER_USER || key === REDUCER_AUTH_LOCAL ? {
                    ...outboundState,
                    initialized: undefined
                } : outboundState;
            },
            // define which reducers this transform gets called for.
            { whitelist: [REDUCER_USER, REDUCER_AUTH_LOCAL] }
        )]
    },
    combineSlices(
        localAuthSlice,
        authAPI,
        productsAPI,
        appSlice,
        userSlice
    ).inject({reducerPath: sessionAuthSlice.reducerPath, reducer: auth as unknown as Reducer<AuthState>}, { overrideExisting: true })
);

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>
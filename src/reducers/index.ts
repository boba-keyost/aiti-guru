import {combineSlices, type Slice} from "@reduxjs/toolkit";
import type {Reducer} from "redux";
import {createTransform, persistReducer} from "redux-persist";
import localStorage from 'redux-persist/lib/storage';
import sessionStorage from 'redux-persist/lib/storage/session';
import {authAPI} from "~/api/authAPI";
import {productsAPI} from "~/api/productsAPI";
import type {AuthState} from "~/reducers/auth.types";
import type {UserState} from "~/reducers/user.types";
import appSlice from "./app";
import {localAuthSlice, sessionAuthSlice} from "./auth";
import userSlice from "./user";

function createPersistReducer<StateType>(slice: Slice<StateType>, storage: typeof localStorage | typeof sessionStorage) {
    return persistReducer(
        {
        key: slice.reducerPath,
        storage,
        transforms: [createTransform(
            (inboundState, key) => {
                return key === "initialized" ? undefined : inboundState;
            },
            (outboundState, key) => {
                return key === "initialized" ? undefined : outboundState;
            }
        )]
    },
        slice.reducer)
}

export const rootReducer = combineSlices(
        authAPI,
        productsAPI,
        appSlice,
    )
    .inject({reducerPath: userSlice.reducerPath, reducer: createPersistReducer(userSlice, localStorage) as unknown as Reducer<UserState>}, { overrideExisting: true })
    .inject({reducerPath: localAuthSlice.reducerPath, reducer: createPersistReducer(localAuthSlice, localStorage) as unknown as Reducer<AuthState>}, { overrideExisting: true })
    .inject({reducerPath: sessionAuthSlice.reducerPath, reducer: createPersistReducer(sessionAuthSlice, sessionStorage) as unknown as Reducer<AuthState>}, { overrideExisting: true })

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>
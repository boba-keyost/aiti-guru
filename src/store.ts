import {configureStore} from "@reduxjs/toolkit";
import {useMemo} from "react";
import {useDispatch} from "react-redux";
import {FLUSH, PAUSE, PERSIST, persistReducer, PURGE, REGISTER, REHYDRATE} from "redux-persist";
import localStorage from "redux-persist/lib/storage";
import {baseAPI} from "~/api/baseAPI";
import type {NonUndefined} from "~/misc.types";
import {rootReducer} from "~/reducers";

const apiMiddlewares = [
    baseAPI.middleware,
];

export function getStore() {
    return useMemo(() => {
        return configureStore({
            reducer:  persistReducer({key: "_",whitelist: [],storage: localStorage},rootReducer),
            middleware: (getDefaultMiddleware) => getDefaultMiddleware({
                serializableCheck: {
                    ignoredActions: [
                        FLUSH,
                        REHYDRATE,
                        PAUSE,
                        PERSIST,
                        PURGE,
                        REGISTER,
                    ],
                }
            }).concat(apiMiddlewares),
        });
    }, []);
}

export type StoreType = NonUndefined<ReturnType<typeof configureStore>>
export const useAppDispatch = () => useDispatch<StoreType["dispatch"]>();
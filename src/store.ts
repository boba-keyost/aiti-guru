import {configureStore} from "@reduxjs/toolkit";
import {useMemo} from "react";
import {useDispatch} from "react-redux";
import {FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE} from "redux-persist";
import {baseAPI} from "~/api/baseAPI";
import type {NonUndefined} from "~/misc.types";
import {rootReducer} from "~/reducers";

const apiMiddlewares = [
    baseAPI.middleware,
];

export function getStore() {
    return useMemo(() => {
        return configureStore({
            reducer: rootReducer,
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
import {configureStore} from "@reduxjs/toolkit";
import {useState} from "react";
import {useDispatch} from "react-redux";
import {FLUSH, PAUSE, PERSIST, persistReducer, PURGE, REGISTER, REHYDRATE} from "redux-persist";
import storage from "redux-persist/lib/storage";
import {baseAPI} from "~/api/baseAPI";
import {useOnMountUnsafe} from "~/hooks";
import type {NonUndefined} from "~/misc.types";
import {rootReducer} from "~/reducers";
import type {PersistConfig} from "~/reducers/index.types";

const apiMiddlewares = [
    baseAPI.middleware,
];

export function createStore(persist: boolean, persistConfig: PersistConfig) {
    return persist
        ? configureStore({
            reducer: persistReducer(
                {
                    ...persistConfig,
                    key: "root",
                    storage,
                },
                rootReducer
            ),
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
        })
        : configureStore({
            reducer: rootReducer,
            middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiMiddlewares),
        });
}

export function getStore(persist: boolean, persistConfig: PersistConfig) {
    const storeKey = `persist: "${persist}" whitelist: ${persist && persistConfig?.whitelist || []} blacklist: ${persist && persistConfig?.blacklist || []}`;
    const [store, setStore] = useState<ReturnType<typeof createStore>>();
    useOnMountUnsafe(
        () => {
            setStore(createStore(persist, persistConfig));
        },
        [storeKey],
        storeKey
    );

    return store;
}

export type StoreType = NonUndefined<ReturnType<typeof createStore>>
export const useAppDispatch = () => useDispatch<StoreType["dispatch"]>();
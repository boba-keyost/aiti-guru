import {type ReactNode, StrictMode} from "react";
import {HelmetProvider} from "react-helmet-async";
import {Provider} from "react-redux";
import {persistStore} from "redux-persist";
import {PersistGate} from "redux-persist/integration/react";
import {useOnMountUnsafe} from "~/hooks";
import {init as appInit} from "~/reducers/app";
import {localInit as authLocalInit, sessionInit as authSessionInit} from "~/reducers/auth";
import {init as userInit} from "~/reducers/user";

import {routes} from "~/routes";

import {getStore, useAppDispatch} from "~/store";

import type {AppProps} from "./App.props";
import Router from "./Router";


function StoreProvider({persistLoading, children}: Omit<AppProps, "WrapperComponent"> & {children: ReactNode}) {
    const store = getStore();

    const persistor = store ? persistStore(store) : undefined;

    return store ? <Provider store={store}>
        {persistor
            ? <PersistGate persistor={persistor} loading={persistLoading}>{children}</PersistGate>
            : children}
    </Provider> : "initializing store...";
}


function AppWrapper({WrapperComponent}: AppProps) {
    const dispatch = useAppDispatch();

    useOnMountUnsafe(
        () => {
            dispatch(appInit());
            dispatch(authLocalInit());
            dispatch(authSessionInit());
            dispatch(userInit());
        },
        []
    );

    return <StrictMode>
        <Router WrapperComponent={WrapperComponent} routes={routes} />
    </StrictMode>;
}

export default function App(props: AppProps) {
    return <HelmetProvider>
        <StoreProvider {...props}>
            <AppWrapper {...props} />
        </StoreProvider>
    </HelmetProvider>;
}

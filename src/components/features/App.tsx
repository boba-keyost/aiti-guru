import {message} from "antd";
import {type ReactNode, StrictMode, useEffect, useRef} from "react";
import {HelmetProvider} from "react-helmet-async";
import {Provider, useSelector} from "react-redux";
import {persistStore} from "redux-persist";
import {PersistGate} from "redux-persist/integration/react";
import {useLazyGetAuthMeQuery} from "~/api/authAPI";
import {AppContext} from "~/context/AppContext";
import type {ContainerRefElementType} from "~/context/AppContext.props";
import {useOnMountUnsafe} from "~/hooks";
import {init as appInit} from "~/reducers/app";
import {getAccessToken, localInit as authLocalInit, sessionInit as authSessionInit} from "~/reducers/auth";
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
    const accessToken = useSelector(getAccessToken);
    const [getAuthMeQuery] = useLazyGetAuthMeQuery({
        pollingInterval: 60000,
        skipPollingIfUnfocused: true,
    });

    useOnMountUnsafe(
        () => {
            (async () => {
                await Promise.resolve(dispatch(appInit()));
                await Promise.resolve(dispatch(authLocalInit()));
                await Promise.resolve(dispatch(authSessionInit()));
                await Promise.resolve(dispatch(userInit()));
            })();
        },
        []
    );
    useEffect(
        () => {
            (async () => {
                if (accessToken) {
                    await getAuthMeQuery()
                }
            })();
        },
        [accessToken]
    );

    return <StrictMode>
        <Router WrapperComponent={WrapperComponent} routes={routes} />
    </StrictMode>;
}

export default function App(props: AppProps) {
    const popupContainer = useRef<ContainerRefElementType>(null);
    const [messageApi, contextHolder] = message.useMessage({
        getContainer: popupContainer ? () => popupContainer.current as NonNullable<typeof popupContainer.current> : undefined
    });
    return <HelmetProvider>
        <StoreProvider {...props}>
            <AppContext.Provider value={{popupContainer, messageApi, messageContextHolder: contextHolder}}>
                <AppWrapper {...props}/>
            </AppContext.Provider>
        </StoreProvider>
    </HelmetProvider>;
}

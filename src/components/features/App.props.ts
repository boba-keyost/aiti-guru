import type {ElementType} from "react";

import type {PersistGateProps} from "redux-persist/integration/react";
import type {PersistConfig} from "~/reducers/index.types";

export interface AppProps{
    WrapperComponent: ElementType,
    persist: boolean,
    persistConfig?: PersistConfig,
    persistLoading?: PersistGateProps["loading"],
}
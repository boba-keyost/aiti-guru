import type {ElementType} from "react";

import type {PersistGateProps} from "redux-persist/integration/react";

export interface AppProps{
    WrapperComponent: ElementType,
    persistLoading?: PersistGateProps["loading"],
}
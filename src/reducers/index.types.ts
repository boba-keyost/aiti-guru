import type {PersistConfig as ReduxPersistConfig} from "redux-persist";

export type PersistConfig = Omit<Partial<ReduxPersistConfig<unknown>>, "getStoredState" | "storage" | "stateReconciler" | "writeFailHandler">/* & {
    transforms?: Array<Transform<unknown, unknown>>;
}*/
import type {PersistConfig as ReduxPersistConfig} from "redux-persist";
import type {Transform} from "redux-persist/es/types";

export type PersistConfig<HSS, ESS> = Omit<Partial<ReduxPersistConfig<unknown>>, "getStoredState" | "storage" | "stateReconciler" | "writeFailHandler" | "transforms"> & {
    transforms?: Array<Transform<HSS, ESS>>;
}
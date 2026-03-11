import type {PayloadAction} from "@reduxjs/toolkit";
import type {Location, UIMatch} from "@remix-run/router";
import type {Route} from "~/components/features/Route.props";


export interface AppState {
    initialized: boolean,
    location: Partial<Location>,
    matches: UIMatch[],
    route?: Route,
    changingLocation?: string,
}

export type AppLocationChangePayload = PayloadAction<{
    location: Location,
    matches: UIMatch[]
    route?: Route,
}>
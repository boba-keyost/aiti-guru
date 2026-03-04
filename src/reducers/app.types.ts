import type {PayloadAction} from "@reduxjs/toolkit";
import type {Location, UIMatch} from "@remix-run/router";


export interface AppState {
    initialized: boolean,
    location: Partial<Location>,
    matches: UIMatch[],
    changingLocation?: string,
}

export type AppLocationChangePayload = PayloadAction<{
    location: Location,
    matches: UIMatch[]
}>
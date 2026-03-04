import type {PayloadAction} from "@reduxjs/toolkit";
import {createSlice} from "@reduxjs/toolkit";
import type {AppLocationChangePayload, AppState} from "~/reducers/app.types";

const initialState: AppState = {
    initialized: false,
    location: {},
    matches: [],
};

export const appSlice = createSlice({
    name: "app",
    initialState,
    reducers: {
        init: (state) => ({
            ...state,
            initialized: true,
        }),
        locationChange: (state, action: AppLocationChangePayload) => {
            state = {
                ...state,
                location: action.payload.location,
                matches: action.payload.matches,
            };
            return state;
        },
        setWindowLocation: (state, {payload: location}: PayloadAction<string>) => {
            state = {
                ...state,
                changingLocation: location,
            };
            window.location.assign(location);
            return state;
        }
    },
    selectors: {
        getLocation: state => state.location,
        getMatches: state => state.matches,
        isLocationChanging: state => typeof state.changingLocation !== "undefined" && state.changingLocation.length > 0,
    },
});

export const {init, locationChange, setWindowLocation} = appSlice.actions;

export const {isLocationChanging, getLocation, getMatches} = appSlice.selectors;

export default appSlice;
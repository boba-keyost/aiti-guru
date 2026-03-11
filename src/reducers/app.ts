import {createSelector, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {REDUCER_APP} from "~/constants/Reducers";
import type {AppLocationChangePayload, AppState} from "~/reducers/app.types";

const initialState: AppState = {
    initialized: false,
    location: {},
    matches: [],
};

export const appSlice = createSlice({
    name: REDUCER_APP,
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
                route: action.payload.route,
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
        getPageTemplates: createSelector(
            [
                (state: AppState) => state.route,
            ],
            (route): string[] => {
                const templates: string[] = [];
                if (route) {
                    if (route.id) {
                        templates.push(route.id);
                    }
                    if (route.tpl) {
                        templates.push(route.tpl);
                    }
                }
                return templates;
            }
        ),
        isLocationChanging: state => typeof state.changingLocation !== "undefined" && state.changingLocation.length > 0,
    },
});

export const {init, locationChange, setWindowLocation} = appSlice.actions;

export const {isLocationChanging, getPageTemplates, getLocation, getMatches} = appSlice.selectors;

export default appSlice;
import {combineSlices} from "@reduxjs/toolkit";
import {baseAPI} from "~/api/baseAPI";
import userSlice from "~/reducers/user";
import appSlice from "./app";

export const rootReducer = combineSlices(
    baseAPI,
    appSlice,
    userSlice
);

export type RootState = ReturnType<typeof rootReducer>
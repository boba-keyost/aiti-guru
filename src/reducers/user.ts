import {createSlice} from "@reduxjs/toolkit";
import type {UserState} from "~/reducers/user.types";

const initialState: UserState = {
    id: 0,
    initialized: false,
    status: "",
    username: "",
    email: "",
    firstName: "",
    lastName: "",
};

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        init: (state) => ({
            ...state,
            initialized: true,
        }),
    },
    selectors: {
        getUserStatus: state => state.status,
        isAnonymous: state => state.id === 0,
        getCurrentUser: state => state.id === 0 ? undefined : state,
    }
});

export const {init} = userSlice.actions;

export const {
    getUserStatus,
    isAnonymous,
    getCurrentUser,
} = userSlice.selectors;

export default userSlice;
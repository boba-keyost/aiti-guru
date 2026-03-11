import {createSlice} from "@reduxjs/toolkit";
import {authAPI} from "~/api/authAPI";
import {REDUCER_USER} from "~/constants/Reducers";
import {USER_STATE_LOADED, USER_STATE_LOADING} from "~/constants/User";
import type {UserState} from "~/reducers/user.types";

export const initialState: UserState = {
    id: 0,
    state: "",
    username: "",
    email: "",
    firstName: "",
    lastName: "",
};

export const userSlice = createSlice({
    name: REDUCER_USER,
    initialState,
    reducers: {
        init: (state) => ({
            ...state,
            initialized: true,
        }),
        logout: () => initialState
    },
    extraReducers: builder => {
        builder.addMatcher(
            authAPI.endpoints.getAuthMe.matchPending,
            (state) => {
                return {
                    ...state,
                    state: USER_STATE_LOADING
                };
            }
        );
        builder.addMatcher(
            authAPI.endpoints.getAuthMe.matchFulfilled,
            (state, {payload: user}) => {
                return {
                    ...state,
                    ...(user || {}),
                    state: USER_STATE_LOADED,
                };
            }
        );
        builder.addMatcher(
            authAPI.endpoints.getAuthMe.matchRejected,
            (state, {payload}) => {
                const errorPayload = payload as {status: number};
                return errorPayload && errorPayload.status && [400, 401].includes(errorPayload.status) ? initialState : state;
            }
        );
        builder.addMatcher(
            authAPI.endpoints.postAuthLogin.matchFulfilled,
            (state, {payload: user} ) => {
                return user.id && user.accessToken
                    ? {
                        ...initialState,
                        state: state.state,
                        id: user.id,
                        username: user.username,
                        email: user.email,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        gender: user.gender,
                        image: user.image,
                    }
                    : state;
            }
        );
        builder.addMatcher(
            authAPI.endpoints.postAuthLogout.matchFulfilled,
            () => initialState
        );
    },
    selectors: {
        getUserID: state => state.id,
        getCurrentUser: state => state.id === 0 ? undefined : state,
    }
});

export const {init, logout} = userSlice.actions;

export const {
    getCurrentUser,
    getUserID
} = userSlice.selectors;



export default userSlice;
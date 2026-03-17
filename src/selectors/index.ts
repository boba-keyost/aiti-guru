import {createSelector} from "@reduxjs/toolkit";
import {getAccessToken} from "~/reducers/auth";
import {getUser, getUserID} from "~/reducers/user";
import type {UserState} from "~/reducers/user.types";

export const isAnonymousSelector = createSelector(
    [
        getUserID,
        getAccessToken,
    ],
    (userID: number, accessToken: string): boolean => {
        return userID === 0 || accessToken === ""
    }
)

export const getCurrentUserSelector = createSelector(
    [
        isAnonymousSelector,
        getUser,
    ],
    (isAnon: boolean, user: UserState): UserState | undefined => {
        return !isAnon ? {...user} : undefined
    }
)
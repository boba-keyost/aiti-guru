import {createSelector} from "@reduxjs/toolkit";
import {getAccessToken} from "~/reducers/auth";
import {getUserID} from "~/reducers/user";

export const isAnonymousSelector = createSelector(
    [
        getUserID,
        getAccessToken,
    ],
    (userID: number, accessToken: string): boolean => {
        return userID === 0 || accessToken === ""
    }
)
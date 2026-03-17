// noinspection JSUnusedGlobalSymbols

import type {
    GetAuthMeRequest,
    GetAuthMeResponse,
    PostAuthLoginRequest,
    PostAuthLoginResponse,
    PostAuthLogoutRequest,
    PostAuthLogoutResponse,
    PostAuthRefreshRequest,
    PostAuthRefreshResponse
} from "~/api/authAPI.types";

import {baseAPI as api} from "~/api/baseAPI";
import {TagAuth, TagProduct} from "~/constants/Tags";

const injectedRtkApi = api.injectEndpoints({
    endpoints: (build) => ({
        getAuthMe: build.query<
            GetAuthMeResponse,
            GetAuthMeRequest
        >({
            query: () => ({ url: "/auth/me" }),
            providesTags: () => [{type: TagAuth, id: "current"}],
            extraOptions: {
                authRequired: true,
            }
        }),
        postAuthLogin: build.mutation<
            PostAuthLoginResponse,
            PostAuthLoginRequest
        >({
            query: (queryArg) => ({
                url: "/auth/login",
                method: "POST",
                body: queryArg,
            }),
            invalidatesTags: [
                {type: TagAuth, id: "current"},
                {type: TagProduct},
            ]
        }),
        postAuthRefresh: build.mutation<
            PostAuthRefreshResponse,
            PostAuthRefreshRequest
        >({
            query: (queryArg) => ({
                url: "/auth/refresh",
                method: "POST",
                body: queryArg,
            }),
            extraOptions: {
                authRequired: true,
            }
        }),
        postAuthLogout: build.mutation<
            PostAuthLogoutResponse,
            PostAuthLogoutRequest
        >({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            invalidatesTags: [
                {type: TagAuth, id: "current"},
                {type: TagProduct},
            ],
            extraOptions: {
                authRequired: true,
            }
        }),
    }),
    overrideExisting: false,
});
export { injectedRtkApi as authAPI };
export const {
    useGetAuthMeQuery,
    useLazyGetAuthMeQuery,
    usePostAuthLoginMutation,
    usePostAuthRefreshMutation,
    usePostAuthLogoutMutation
} = injectedRtkApi;

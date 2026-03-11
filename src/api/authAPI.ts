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
import {TagAuth} from "~/constants/Tags";

const injectedRtkApi = api.injectEndpoints({
    endpoints: (build) => ({
        getAuthMe: build.query<
            GetAuthMeResponse,
            GetAuthMeRequest
        >({
            query: () => ({ url: "/auth/me" }),
            providesTags: () => [{type: TagAuth, id: "current"}],
            /*async onQueryStarted(_, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                } catch (e){
                    const err = e as {error?: {status?: number}};
                    if (err.error && (err.error.status === 400)) {
                        dispatch(injectedRtkApi.util.invalidateTags([TagAuth]));
                    }
                }
            },*/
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
            invalidatesTags: [{type: TagAuth, id: "current"}]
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
        }),
        postAuthLogout: build.mutation<
            PostAuthLogoutResponse,
            PostAuthLogoutRequest
        >({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            invalidatesTags: [{type: TagAuth, id: "current"}]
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

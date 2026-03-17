import {type BaseQueryFn, type FetchArgs, retry as rtkRetry} from "@reduxjs/toolkit/query";
import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import qs from "qs";
import {authAPI} from "~/api/authAPI";
import type {APIExtraOptions} from "~/api/baseAPI.types";
import {REDUCER_API} from "~/constants/Reducers";
import {TagAuth, TagProduct} from "~/constants/Tags";
import {isAuthErrorExpired} from "~/lib";
import {getTokens, localFill, sessionFill} from "~/reducers/auth";
import type {AuthState} from "~/reducers/auth.types";

export function prepareFetchBaseQuery(baseUrl = VITE__API_ENDPOINT, headers: [string, string][] = []) {
    const baseQueryFn:BaseQueryFn<string | FetchArgs, unknown, unknown, APIExtraOptions> = async (args: string | FetchArgs, api, extraOptions) => {
        const state = api.getState() as {[p: string]: AuthState}
        const {accessToken, refreshToken, isSession} = getTokens(state);
        
        const exec = async () => await fetchBaseQuery({
            credentials: "omit",
            baseUrl,
            prepareHeaders: (fetchHeaders) => {
                const headersList = [...headers];
                
                if (accessToken) {
                    headersList.unshift(["authorization", `Bearer ${accessToken}`]);
                }
                
                headersList.unshift(["X-Requested-With", "XMLHttpRequest"]);
                headersList.forEach(header => fetchHeaders.set(...header));
                
                return fetchHeaders;
            },
            paramsSerializer: (params) => {
                return qs.stringify(params);
            }
        })(args, api, extraOptions);
        
        let result: Awaited<ReturnType<typeof exec>> = {
            data: null
        };
        if (accessToken || !extraOptions?.authRequired) {
            result = await exec();
            if (result.error && isAuthErrorExpired(result.error)) {
                const refreshResult = await api.dispatch(authAPI.endpoints.postAuthRefresh.initiate({refreshToken}))
                if (!refreshResult.error && refreshResult.data) {
                    await Promise.resolve(api.dispatch(isSession ? sessionFill(refreshResult.data) :  localFill(refreshResult.data)))
                    result = await exec()
                }
            }
            
            if (result.error) {
                if (api.type === "mutation" || typeof result.error.status === "number" && result.error.status < 500) {
                    rtkRetry.fail(result.error, result.meta);
                }
            }
        }
        
        return result;
    }
    return rtkRetry(
        baseQueryFn,
        {maxRetries: 5}
    );
}

export const baseAPI  = createApi({
    reducerPath: REDUCER_API,
    baseQuery: prepareFetchBaseQuery(),
    tagTypes: [TagAuth, TagProduct],
    endpoints: () => ({}),
});

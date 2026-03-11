import {type FetchArgs, retry as rtkRetry} from "@reduxjs/toolkit/query";
import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import qs from "qs";
import {REDUCER_API} from "~/constants/Reducers";
import {TagAuth, TagProduct} from "~/constants/Tags";
import {getAccessToken} from "~/reducers/auth";
import type {AuthState} from "~/reducers/auth.types";

export function prepareFetchBaseQuery(baseUrl = VITE__API_ENDPOINT, headers: [string, string][] = []) {
    return rtkRetry(
        async (args: string | FetchArgs, api, extraOptions) => {
            const result = await fetchBaseQuery({
                credentials: "omit",
                baseUrl,
                prepareHeaders: (fetchHeaders, {getState}) => {
                    const headersList = [...headers];
                    const accessToken = getAccessToken(getState() as {[p: string]: AuthState});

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

            if (result.error) {
                if (api.type === "mutation" || typeof result.error.status === "number" && result.error.status < 500) {
                    rtkRetry.fail(result.error, result.meta);
                }
            }

            return result;
        },
        {maxRetries: 5}
    );
}

export const baseAPI  = createApi({
    reducerPath: REDUCER_API,
    baseQuery: prepareFetchBaseQuery(),
    tagTypes: [TagAuth, TagProduct],
    endpoints: () => ({}),
});

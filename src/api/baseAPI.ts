import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {type FetchArgs, retry as rtkRetry} from "@reduxjs/toolkit/query";
import qs from "qs";

export function prepareFetchBaseQuery(baseUrl = VITE__API_ENDPOINT, headers: [string, string][] = []) {
    return rtkRetry(
        async (args: string | FetchArgs, api, extraOptions) => {
            const result = await fetchBaseQuery({
                credentials: "omit",
                baseUrl,
                prepareHeaders: (fetchHeaders) => {
                    const headersList = [...headers];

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
    baseQuery: prepareFetchBaseQuery(),
    endpoints: () => ({}),
});

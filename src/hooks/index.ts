import {type DependencyList, type EffectCallback, useEffect, useMemo, useRef} from "react";
import type {Location} from "react-router"
import {composeURLString, parseURLString, qsParse} from "~/lib";
import type {RetURLParam, URLScheme} from "~/misc.types";

export function useOnMountUnsafe(effect: EffectCallback, deps: DependencyList = [], refVal: boolean | string | number = true) {
    const initialized = useRef<boolean | string | number>(false);

    useEffect(() => {
        if (!initialized.current || initialized.current !== refVal) {
            initialized.current = refVal;
            effect();
        }
    }, deps);
}

export function useRetURL(urlString: string, location: Location | string, retURLParam: RetURLParam): string {
    const locationKey = typeof location === "string" ? location : location.key;
    return useMemo(() => {
        if (retURLParam) {
            const urlScheme = parseURLString(urlString);
            if (urlScheme) {
                let locationScheme: Partial<URLScheme> | false;
                if (typeof location === "string") {
                    locationScheme = parseURLString(location);
                    if (locationScheme && !locationScheme.query) {
                        locationScheme.query = {};
                    }
                } else {
                    locationScheme = {
                        ...location,
                        query: qsParse(location.search),
                    };
                }
                let retURLQueryParam = typeof retURLParam === "function" ? retURLParam(urlScheme, locationScheme, true) : retURLParam;
                if (retURLQueryParam === true) {
                    retURLQueryParam = "_ret";
                }
                if (retURLQueryParam && locationScheme && locationScheme.query && typeof locationScheme.query === "object" && locationScheme.query[retURLQueryParam]) {
                    locationScheme = parseURLString(locationScheme.query[retURLQueryParam] + "");
                }
                if (locationScheme) {
                    if (typeof retURLParam === "function") {
                        retURLQueryParam = retURLParam(urlScheme, locationScheme);
                        if (retURLQueryParam === true) {
                            retURLQueryParam = "_ret";
                        }
                    }

                    if (retURLQueryParam) {
                        if (urlScheme.pathname !== locationScheme.pathname) {
                            if (!urlScheme.query) {
                                urlScheme.query = {};
                            }
                            if (typeof urlScheme.query !== "object") {
                                urlScheme.query = {
                                    "_q": urlScheme.query
                                }
                            }
                            urlScheme.query[retURLQueryParam] = composeURLString(locationScheme);
                            urlString = composeURLString(urlScheme);
                        }
                    }
                }
            }
        }

        return urlString;
    }, [urlString, locationKey, retURLParam]);
}
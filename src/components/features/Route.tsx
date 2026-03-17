import {useEffect} from "react";
import {useSelector} from "react-redux";
import {useLocation, useMatches, useNavigate} from "react-router";
import {URL_LOGIN} from "~/constants/URL";
import {useOnMountUnsafe, useRetURL} from "~/hooks";

import {locationChange} from "~/reducers/app";
import {isAnonymousSelector} from "~/selectors";
import {useAppDispatch} from "~/store";

import type {RouteProps} from "./Route.props";

function DefaultWrapperComponent() {
    return "WrapperComponent not defined";
}

export default function Route({
    route,
    WrapperComponent = DefaultWrapperComponent,
    ...props
}: RouteProps){
    const location = useLocation();
    const matches = useMatches();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const isAnonymous = useSelector(isAnonymousSelector);

    const loginURL = useRetURL(URL_LOGIN, location, true);

    useOnMountUnsafe(
        () => {
            dispatch(locationChange({
                location,
                matches,
                route,
            }));
        },
        [
            location.key,
            location.pathname,
            isAnonymous,
        ],
        location.key
    );
    useEffect(
        () => {
            if (isAnonymous && route.authRequired) {
                navigate(loginURL);
            }
        },
        [
            route.authRequired,
            isAnonymous,
            loginURL,
        ]
    );
    return isAnonymous && route.authRequired ? null : <WrapperComponent {...props}/>;
}
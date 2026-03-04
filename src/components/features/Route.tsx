import {useSelector} from "react-redux";
import {useLocation, useMatches} from "react-router";
import {useOnMountUnsafe} from "~/hooks";

import {locationChange} from "~/reducers/app";
import {isAnonymous as isAnonymousSelector} from "~/reducers/user";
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
    const isAnonymous = useSelector(isAnonymousSelector);

    useOnMountUnsafe(
        () => {
            dispatch(locationChange({
                location,
                matches,
            }));
        },
        [
            location.key,
            location.pathname,
            isAnonymous,
        ],
        location.key
    );
    return <WrapperComponent tpl={route.tpl} {...props}/>;
}
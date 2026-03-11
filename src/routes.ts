import type {Route} from "~/components/features/Route.props";
import {URL_LOGIN, URL_LOGOUT} from "~/constants/URL";

export const routes: Route[] = [
    {
        index: true,
        id: "main",
        path: "/",
        caseSensitive: false,
        tpl: "products",
        authRequired: true,
    },
    {
        id: "login",
        path: URL_LOGIN,
        caseSensitive: false,
    },
    {
        id: "logout",
        path: URL_LOGOUT,
        caseSensitive: false,
    },
];
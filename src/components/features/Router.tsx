import {useMemo} from "react";
import {
    createBrowserRouter,
    type RouteObject,
    RouterProvider as ReactRouterProvider,
    useInRouterContext,
    useRoutes
} from "react-router";
import Route from "./Route";
import type {RouterProps} from "./Router.props";


function BrowserRouter({
    routes
}: {
    routes: RouterProps["routes"]
}){
    const routesKeyReducer = (routesKey: string, route: RouteObject): string => {
        if (route.children && route.children.length > 0) {
            routesKey += route.children.reduce(routesKeyReducer, "-" + route.id + "->");
        } else {
            routesKey += "-" + route.id;
        }

        return routesKey;
    };

    const routesKey = routes.reduce(routesKeyReducer, "routes->");

    const router = useMemo(() => createBrowserRouter(
        routes,
        {
            basename: "",
            future: {
                v7_relativeSplatPath: true,
                v7_fetcherPersist: true,
                v7_normalizeFormMethod: true,
                v7_partialHydration: true,
                v7_skipActionErrorRevalidation: true,
            }
        }
    ), [routesKey]);
    return <ReactRouterProvider router={router}/>;
}

export default function Router({
    WrapperComponent,
   routes,
}: RouterProps){
    routes = routes.map((route: RouterProps["routes"][number]): RouterProps["routes"][number] => {
        return route.element
            ? route
            : {
                ...route,
                element: <Route WrapperComponent={WrapperComponent} route={route}/>
            }
    })

    return useInRouterContext()
        ? useRoutes(routes)
        : <BrowserRouter routes={routes}/>;
}
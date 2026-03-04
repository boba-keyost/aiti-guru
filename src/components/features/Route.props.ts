import type {RouteObject} from "react-router";
import type {AppProps} from "~/components/features/App.props";

export type Route = RouteObject & {
    tpl?: "string",
}
export interface RouteProps {
    WrapperComponent: AppProps["WrapperComponent"],
    route: Route,
}
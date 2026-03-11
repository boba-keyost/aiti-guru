import type {RouteObject} from "react-router";
import type {AppProps} from "~/components/features/App.props";

export type Route = RouteObject & {
    tpl?: string,
    authRequired?: boolean,
}
export interface RouteProps {
    WrapperComponent: AppProps<unknown, unknown>["WrapperComponent"],
    route: Route,
}
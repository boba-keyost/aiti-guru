import type {AppProps} from "~/components/features/App.props";
import type {Route} from "~/components/features/Route.props";


export interface RouterProps{
    WrapperComponent: AppProps["WrapperComponent"],
    routes: Route[]
}
import {type ErrorBoundaryProps as ReactErrorBoundaryProps} from "react-error-boundary";
import type {ComponentProps} from "~/component.props";

export type ErrorBoundaryProps = ComponentProps & {
    onReset?: ReactErrorBoundaryProps["onReset"]
}

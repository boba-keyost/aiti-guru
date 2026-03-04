import type {ReactNode} from "react";
import type {ComponentProps} from "~/component.props";

export interface LoaderProps extends ComponentProps{
    animate?: boolean,
    position?: "relative" | "absolute" | "fixed",
    loadingText?: ReactNode,
}
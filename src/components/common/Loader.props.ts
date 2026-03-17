import type {SpinProps} from "antd";
import type {ReactNode} from "react";
import type {ComponentProps} from "~/component.props";

export interface LoaderProps extends ComponentProps, Omit<SpinProps, "className" | "type">{
    animate?: boolean,
    position?: "relative" | "absolute" | "fixed",
    loadingText?: ReactNode,
    type?: "text" | "spin",
    forceWrap?: boolean,
}
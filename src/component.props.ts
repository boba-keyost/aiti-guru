import type {ReactNode} from "react";

export interface ComponentProps extends Omit<ComponentEventsProps, "onChange">{
    className?: string | string[],
    children?: ReactNode,
}

export interface ComponentEventsProps {
    onChange?: (...args: unknown[]) => unknown,
    onClick?: (...args: unknown[]) => unknown,
    onFocus?: (...args: unknown[]) => unknown,
    onBlur?: (...args: unknown[]) => unknown,
}
import type {ReactNode} from "react";
import type {FormProps as ReactFinalFormProps} from "react-final-form";

export interface ComponentProps extends Omit<ComponentEventsProps, "onChange">{
    className?: string | string[],
    classes?: {[key: string]: string},
    children?: ReactNode,
}

export interface FormComponentProps<FormValues = Record<string, unknown>> {
    name?: string,
    loading?: boolean,
    initialValues?: Partial<FormValues>,
    onSubmit: ReactFinalFormProps<FormValues>["onSubmit"],
}

export interface ComponentEventsProps {
    onChange?: (...args: unknown[]) => unknown,
    onClick?: (...args: unknown[]) => unknown,
    onFocus?: (...args: unknown[]) => unknown,
    onBlur?: (...args: unknown[]) => unknown,
}
import type {ReactNode} from "react";
import type {FormProps as ReactFinalFormFormProps, FormRenderProps} from "react-final-form";
import type {FormComponentProps} from "~/component.props";

export interface FormChildrenProps<FormValues = Record<string, unknown>> extends FormRenderProps<FormValues>{
    autoSubmitTimeLeft?: number,
    cancelAutoSubmit?: () => void,
}

export type FormProps<FormValues = Record<string, unknown>> = Omit<ReactFinalFormFormProps<FormValues> & FormComponentProps<FormValues>, "children"> & {
    name: string,
    children: (args: FormChildrenProps<FormValues>) => ReactNode,
    autoSubmitTime?: number,
}
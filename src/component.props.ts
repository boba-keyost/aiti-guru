import type {
    ComponentPropsWithRef as ReactComponentPropsWithRef,
    ElementType,
    MutableRefObject,
    ReactNode
} from "react";
import type {FormProps as ReactFinalFormProps} from "react-final-form";
import type {FormRenderProps as ReactFinalFormRenderProps} from "react-final-form/dist/types";

export type ComponentProps<T extends ElementType = "div"> = Omit<ReactComponentPropsWithRef<T>, "className" | "classes" | "children"> & {
    className?: string | string[],
    classes?: {[key: string]: string},
    children?: ReactNode,
}

export type FormComponentProps<FormValues = Record<string, unknown>, T extends ElementType = "form"> =  Omit<ComponentProps<T>, "onSubmit"> & {
    name?: string,
    loading?: boolean,
    initialValues?: Partial<FormValues>,
    onSubmit: ReactFinalFormProps<FormValues>["onSubmit"],
    formRef?: MutableRefObject<ReactFinalFormRenderProps<FormValues>["form"] | undefined>
}
import type {ComponentProps, FormComponentProps} from "~/component.props";
import {FormProps} from "~/components/common/Form.props";

export type LogoutValues = {
    "ret-url"?: string,
    "logout-all"?: boolean,
};

export interface LogoutFormProps extends ComponentProps, FormComponentProps<LogoutValues> {
    initialValues: LogoutValues,
    autoSubmitTime?: FormProps["autoSubmitTime"],
}
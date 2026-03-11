import type {ComponentProps, FormComponentProps} from "~/component.props";
import type {UserState} from "~/reducers/user.types";

export type LoginValues = {
    username: string,
    password: string,
    "remember-me": boolean,
};

export interface LoginFormProps extends ComponentProps, FormComponentProps<LoginValues> {
    initialValues: LoginValues,
    currentUser?: UserState
}
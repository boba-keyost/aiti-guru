import classNames from "classnames";
import {FORM_ERROR} from "final-form";
import {useSelector} from "react-redux";
import {usePostAuthLoginMutation} from "~/api/authAPI";
import type {AuthTokenPayload} from "~/api/authAPI.types";
import LoginForm from "~/components/forms/LoginForm";
import type {LoginValues} from "~/components/forms/LoginForm.props";
import type {LoginProps} from "~/components/templates/Login.props";
import {localClear, localFill, sessionClear, sessionFill} from "~/reducers/auth";
import {getCurrentUser} from "~/reducers/user";
import {useAppDispatch} from "~/store";
import classes from "./Login.module.pcss";

export default function Login({className: propsClassName, onSuccess}: LoginProps) {
    const currentUser = useSelector(getCurrentUser)
    const dispatch = useAppDispatch();
    const [postAuthLogin, postAuthLoginProps] = usePostAuthLoginMutation({});

    const initialValues: LoginValues = {
        username: currentUser?.username || "",
        password: "",
        "remember-me": true,
    }
    const loginHandle = async (values: LoginValues) => {
        const resp = await postAuthLogin({
            username: values["username"] || "",
            password: values["password"] || "",
            expiresInMins: values["remember-me"] ? 60 : 15,
        });
        if (resp.error) {
            return {[FORM_ERROR]: resp.error};
        } else if (resp.data) {
            const fillPayload: AuthTokenPayload = {
                accessToken: resp.data.accessToken,
                refreshToken: resp.data.refreshToken,
            }
            await Promise.resolve(dispatch(values["remember-me"] ? sessionClear() : localClear()))
            await Promise.resolve(dispatch(values["remember-me"] ? localFill(fillPayload) : sessionFill(fillPayload)))
            if (onSuccess) {
                await onSuccess()
            }
        }
    };
    return <LoginForm
        className={classNames(propsClassName, classes.login, classes.loginForm)}
        classes={classes}
        initialValues={initialValues}
        onSubmit={loginHandle}
        loading={postAuthLoginProps.isLoading}
        currentUser={currentUser}
    />;
}
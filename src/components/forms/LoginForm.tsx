import classNames from "classnames";
import {useId} from "react";
import {Field} from "react-final-form";
import ErrorMessage from "~/components/common/ErrorMessage";
import type {ErrorMessageProps} from "~/components/common/ErrorMessage.props";

import Form from "~/components/common/Form";

import Loader from "~/components/common/Loader";
import type {LoginFormProps, LoginValues} from "~/components/forms/LoginForm.props";

export default function LoginForm({
    name,
    loading,
    classes: propsClasses,
    initialValues,
    onSubmit,
    currentUser,
    ...props
}: LoginFormProps) {
    const id = useId();

    propsClasses = propsClasses || {}

    return <Form<LoginValues>
        {...props}
        initialValues={{...initialValues}}
        name={name || "login-form"}
        classes={{}}
        className={classNames(props.className, propsClasses.loginForm)}
        onSubmit={onSubmit}
    >
        {({submitting, hasValidationErrors, error, submitError, touched}) => {
            const errors: ErrorMessageProps["error"][] = [];
            if (touched && error) {
                errors.push(error);
            }
            if (submitError) {
                errors.push(submitError);
            }

            const hasInitialUsername = initialValues.username !== undefined && initialValues.username !== "";

            return <>
                {loading || submitting ?
                    <Loader className={propsClasses.loader}/> : null}
                {currentUser ? <div className={classNames(propsClasses.row, propsClasses.rowCurrent)}>
                    Currently logged in as <span className={propsClasses.username}
                        title={currentUser.firstName}>{currentUser.username}</span>
                </div> : null}
                <div
                    className={classNames(propsClasses.row, propsClasses.rowUsername, propsClasses.required)}>
                    <label className={propsClasses.label} htmlFor={`${id}-username`}>Username</label>
                    <Field<LoginValues["username"]> name="username" type="username">
                        {({input, meta: {touched, error}}) => <>
                            <input {...input} autoFocus={!hasInitialUsername} id={`${id}-username`}
                                autoComplete="username"/>
                            {touched && error ? <ErrorMessage classes={propsClasses} error={error}/> : null}
                        </>}
                    </Field>
                </div>
                <div
                    className={classNames(propsClasses.row, propsClasses.rowPassword, propsClasses.required)}>
                    <label className={propsClasses.label} htmlFor={`${id}-password`}>Password</label>
                    <Field<LoginValues["password"]> name="password" type="password">
                        {({input, meta: {touched, error}}) => <>
                            <input {...input} autoFocus={hasInitialUsername} id={`${id}-password`} autoComplete="password"/>
                            {touched && error ? <ErrorMessage classes={propsClasses} error={error}/> : null}
                        </>}
                    </Field>
                </div>
                <div
                    className={classNames(propsClasses.row, propsClasses.rowRememberMe)}>
                    <Field<LoginValues["remember-me"]> name="remember-me" type="checkbox">
                        {({input, meta: {touched, error}}) => <>
                        <label className={propsClasses.label} htmlFor={`${id}-remember-me`}>Remember me</label>
                        <input {...input} value="remember-me" id={`${id}-remember-me`}/>
                        {touched && error ? <ErrorMessage classes={propsClasses} error={error}/> : null}
                    </>
                    }
                    </Field>
                </div>
                <div className={classNames(propsClasses.row, propsClasses.rowError)}>
                    {errors.map((e, i) => <ErrorMessage
                        key={i}
                        classes={propsClasses}
                        className={propsClasses.loginError}
                        error={e}
                        skipErrCodes
                    />)}
                </div>
                <div className={classNames(propsClasses.row, propsClasses.rowSubmit)}>
                    <button
                        className={propsClasses.submit}
                        disabled={hasValidationErrors || loading || submitting}
                        type="submit"
                    >
                        {loading || submitting ? "loading..." : "Continue"}
                    </button>
                </div>
        </>;
        }}
    </Form>;
}
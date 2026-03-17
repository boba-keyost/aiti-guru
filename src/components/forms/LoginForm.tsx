import {ArrowLeftOutlined, LockOutlined, UserOutlined} from "@ant-design/icons";
import {Checkbox, Input, Space, Typography} from "antd";
import classNames from "classnames";
import {useId} from "react";
import {Field} from "react-final-form";
import type {ErrorMessageProps} from "~/components/common/ErrorMessage.props";
import ErrorTooltip from "~/components/common/ErrorTooltip";

import Form from "~/components/common/Form";
import Link from "~/components/common/Link";

import Loader from "~/components/common/Loader";
import type {LoginFormProps, LoginValues} from "~/components/forms/LoginForm.props";

export default function LoginForm({
    name,
    loading,
    classes: propsClasses,
    initialValues,
    onSubmit,
    currentUser,
    retURL,
    ...props
}: LoginFormProps) {
    const id = useId();

    propsClasses = propsClasses || {}
    
    const {Text} = Typography

    return <Form<LoginValues>
        {...props}
        initialValues={{...initialValues}}
        name={name || "login-form"}
        classes={{}}
        className={classNames(props.className, propsClasses.loginForm)}
        onSubmit={onSubmit}
    >
        {({submitting, error, submitError, touched}) => {
            const errors: ErrorMessageProps["error"] = [];
            if (touched && error) {
                errors.push(error);
            }
            if (submitError) {
                errors.push(submitError);
            }

            const hasInitialUsername = initialValues.username !== undefined && initialValues.username !== "";
            
            return <Loader type="spin" spinning={loading || submitting} className={propsClasses.loader}>
                <ErrorTooltip open={touched && errors.length > 0} error={errors}>
                    <Space.Compact vertical className={propsClasses.fields}>
                        {currentUser ? <Text className={classNames(propsClasses.row, propsClasses.currentUser)} type="secondary">
                            Вы авторизованы как
                            {' '}
                            <Text className={propsClasses.username} title={currentUser.firstName}>{currentUser.username}</Text>
                            {' '}
                            <Link to={retURL || '/'}><ArrowLeftOutlined/> Вернуться</Link>
                        </Text> : null}
                        <Field<LoginValues["username"]> name="username" type="text" required>
                            {({input, meta: {touched, error}}) =>
                                <Space className={propsClasses.row} vertical>
                                    <label className={propsClasses.label} htmlFor={`${id}-username`}><Text>Логин</Text></label>
                                    <ErrorTooltip open={touched} error={error}>
                                        <Input
                                            {...input}
                                            prefix={<UserOutlined/>}
                                            autoFocus={!hasInitialUsername}
                                            required
                                            placeholder=""
                                            id={`${id}-username`}
                                            allowClear
                                        />
                                    </ErrorTooltip>
                                </Space>}
                        </Field>
                        <Field<LoginValues["password"]> name="password" type="password" required>
                            {({input, meta: {touched, error}}) =>
                                <Space className={propsClasses.row} vertical>
                                    <label className={propsClasses.label} htmlFor={`${id}-password`}><Text>Пароль</Text></label>
                                    <ErrorTooltip open={touched} error={error}>
                                        <Input.Password
                                            {...input}
                                            prefix={<LockOutlined />}
                                            autoFocus={hasInitialUsername}
                                            required
                                            placeholder=""
                                            id={`${id}-password`}
                                            allowClear
                                        />
                                    </ErrorTooltip>
                                </Space>}
                        </Field>
                        <Field<LoginValues["password"]> name="remember-me" type="checkbox">
                            {({input, meta: {touched, error}}) =>
                                <Space className={propsClasses.row} vertical>
                                    <ErrorTooltip open={touched} error={error}>
                                        <Checkbox {...input} id={`${id}-password`}>Запомнить данные</Checkbox>
                                    </ErrorTooltip>
                                </Space>}
                        </Field>
                    </Space.Compact>
                </ErrorTooltip>
            </Loader>
        }}
    </Form>
}
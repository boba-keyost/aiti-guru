import {Flex, Modal, Space, Typography} from "antd";
import classNames from "classnames";
import {FORM_ERROR} from "final-form";
import {useContext, useRef} from "react";
import type {FormRenderProps as ReactFinalFormRenderProps} from "react-final-form/dist/types";
import {useSelector} from "react-redux";
import {usePostAuthLoginMutation} from "~/api/authAPI";
import type {AuthTokenPayload} from "~/api/authAPI.types";
import Logo from "~/assets/logo-opt.svg?react"
import LoginForm from "~/components/forms/LoginForm";
import type {LoginValues} from "~/components/forms/LoginForm.props";
import type {LoginProps} from "~/components/templates/Login.props";
import {AppContext} from "~/context/AppContext";
import {localClear, localFill, sessionClear, sessionFill} from "~/reducers/auth";
import {getCurrentUserSelector} from "~/selectors";
import {useAppDispatch} from "~/store";
import classes from "./Login.module.pcss";

export default function Login({className: propsClassName, onSuccess, retURL}: LoginProps) {
    const currentUser = useSelector(getCurrentUserSelector)
    const dispatch = useAppDispatch();
    const [postAuthLogin, {isLoading: postAuthLoginIsLoading}] = usePostAuthLoginMutation({});
    const addFormRef = useRef<ReactFinalFormRenderProps<LoginValues>["form"]>();
    const {popupContainer} = useContext(AppContext);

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
    
    const {Title} = Typography
    
    return <Modal
        classNames={{
            root: classNames(propsClassName, classes.login)
        }}
        title={<Space vertical className={classes.title}>
            <Logo className={classes.logo}/>
            <Title>Добро пожаловать!</Title>
            <Title level={2} type="secondary">Пожалуйста, авторизируйтесь</Title>
        </Space>}
        closable={false}
        open
        okButtonProps={{ disabled: postAuthLoginIsLoading }}
        cancelButtonProps={{ disabled: postAuthLoginIsLoading }}
        footer={(_originNode, {OkBtn}) => <Flex className={classes.loginFormFooter}><OkBtn/></Flex>}
        onOk={async () => await addFormRef?.current?.submit()}
        mask={{closable: false, enabled: false}}
        okText="Войти"
        getContainer={popupContainer ? () => popupContainer.current as NonNullable<typeof popupContainer.current> : undefined}
    >
        <LoginForm
            className={classes.loginForm}
            classes={classes}
            initialValues={initialValues}
            onSubmit={loginHandle}
            loading={postAuthLoginIsLoading}
            currentUser={currentUser}
            retURL={retURL}
            formRef={addFormRef}
        />
    </Modal>
}
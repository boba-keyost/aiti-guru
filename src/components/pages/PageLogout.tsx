import classNames from "classnames";
import {useEffect} from "react";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router";
import {usePostAuthLogoutMutation} from "~/api/authAPI";
import type {PagePropsCommon} from "~/components/templates/Page.props";
import {URL_LOGIN} from "~/constants/URL";
import {localClear, sessionClear} from "~/reducers/auth";
import {logout} from "~/reducers/user";

import classes from "./PageLogout.module.pcss";

export default function PageLogout({
    className: propsClassName,
}: PagePropsCommon) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [postAuthLogoutMutation] = usePostAuthLogoutMutation()
    useEffect(() => {
        (async () => {
            await dispatch(sessionClear())
            await dispatch(localClear())
            await dispatch(logout())
            await postAuthLogoutMutation()
            await navigate(URL_LOGIN);
        })();
    }, []);
    return <section className={classNames(propsClassName, classes.pageLogout)}>Выполняется выход...</section>;
}
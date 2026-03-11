import classNames from "classnames";
import {useNavigate, useSearchParams} from "react-router";
import Login from "~/components/templates/Login";
import type {PagePropsCommon} from "~/components/templates/Page.props";
import {sanitizePath} from "~/lib";

import classes from "./PageLogin.module.pcss";

export default function PageLogin({
    className: propsClassName,
}: PagePropsCommon) {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const retURL = searchParams.get("_ret") || "/";

    return <section className={classNames(propsClassName, classes.pageLogin)}>
        <h1>Login</h1>
        <Login
            classes={classes}
            onSuccess={async () => {
                await navigate(sanitizePath(retURL));
            }}
        />
    </section>;
}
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
    const retURL = sanitizePath(searchParams.get("_ret") || "/");

    return <section className={classNames(propsClassName, classes.pageLogin)}>
        <Login
            classes={classes}
            retURL={retURL}
            onSuccess={async () => {
                await navigate(retURL);
            }}
        />
    </section>;
}
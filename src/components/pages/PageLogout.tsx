import classNames from "classnames";
import type {PagePropsCommon} from "~/components/templates/Page.props";

import classes from "./PageLogout.module.pcss";

export default function PageLogout({
    className: propsClassName,
    ...props
}: PagePropsCommon) {
    return <section className={classNames(propsClassName, classes.pageLogout)}>
        page-logout
        <pre>p:{JSON.stringify({props}, null, " ")}</pre>
    </section>;
}
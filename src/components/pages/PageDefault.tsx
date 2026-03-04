import classNames from "classnames";
import type {PagePropsCommon} from "~/components/templates/Page.props";

import classes from "./PageDefault.module.pcss";

export default function PageDefault({
    className: propsClassName,
    ...props
}: PagePropsCommon) {
    return <section className={classNames(propsClassName, classes["page-default"])}>
        page-default
        <pre>p:{JSON.stringify({props}, null, " ")}</pre>
    </section>;
}
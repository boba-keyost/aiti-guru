import classNames from "classnames";
import type {PagePropsCommon} from "~/components/templates/Page.props";

import classes from "./PageProducts.module.pcss";

export default function PageProducts({
    className: propsClassName,
    ...props
}: PagePropsCommon) {
    return <section className={classNames(propsClassName, classes.pageProducts)}>
        page-products
        <pre>p:{JSON.stringify({props}, null, " ")}</pre>
    </section>;
}
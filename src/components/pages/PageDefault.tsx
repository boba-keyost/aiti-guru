import {Layout} from 'antd'
import classNames from "classnames";
import type {PagePropsCommon} from "~/components/templates/Page.props";

import classes from "./PageDefault.module.pcss";

export default function PageDefault({
    className: propsClassName,
    ...props
}: PagePropsCommon) {
    return <Layout.Content className={classNames(propsClassName, classes.pageDefault)}>
        page-default
        <pre>p:{JSON.stringify({props}, null, " ")}</pre>
    </Layout.Content>;
}
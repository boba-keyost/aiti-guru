import {Layout} from "antd";
import classNames from "classnames";
import {useSearchParams} from "react-router";
import type {PagePropsCommon} from "~/components/templates/Page.props";
import Products, {prepareFilterProps} from "~/components/templates/Products";

import classes from "./PageProducts.module.pcss";

export default function PageProducts({
    className: propsClassName
}: PagePropsCommon) {
    const [searchParams] = useSearchParams();
    return <Layout.Content className={classNames(propsClassName, classes.pageProducts)}>
        <Products {...prepareFilterProps(searchParams)} openAddForm={searchParams.has("add")}/>
    </Layout.Content>;
}
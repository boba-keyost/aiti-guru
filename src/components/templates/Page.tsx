import classNames from "classnames";
import {useSelector} from "react-redux";

import type {AvailablePages} from "~/components/pages";
import Pages from "~/components/pages";
import {capitalize, isNumber} from "~/lib";
import {getPageTemplates} from "~/reducers/app";

import classes from "./Page.module.pcss";
import type {PageProps} from "./Page.props";

export default function Page({
    className: propsClassName,
    tpl,
    ...props
}: PageProps) {
    if (!tpl) {
        tpl = ""
    }
    const pageTemplates = useSelector(getPageTemplates);

    type PageComponent = typeof Pages[AvailablePages];
    let PageTplComponent: null | PageComponent;
    if (pageTemplates.length) {
        PageTplComponent = pageTemplates.reduce<PageComponent | null>(
            (CurrentPageTplComponent: PageComponent | null, tpl) => {
                if (isNumber(tpl)) {
                    tpl = "_" + tpl;
                }
                tpl = "Page" + tpl.split("-").map(s => capitalize(s)).join("");
                if (!CurrentPageTplComponent && Object.hasOwn(Pages, tpl)) {
                    CurrentPageTplComponent = Pages[tpl as AvailablePages];
                }
                return CurrentPageTplComponent;
            },
            null
        ) || Pages.PageDefault;
    } else {
        PageTplComponent = null;
    }

    return PageTplComponent ? <PageTplComponent
        {...props}
        tpl={tpl}
        className={classNames(propsClassName, classes.page)}
    /> : null;

}
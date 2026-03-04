import classNames from "classnames";
import Loader from "~/components/common/Loader";

import classes from "./Block.module.pcss";
import type {BlockProps} from "./Block.props";

export default function Block({
    className: propsClassName,
    header: propsHeader,
    controls: propsControls,
    controlsPlacement = "header",
    children,
    content: propsContent,
    footer: propsFooter = null,
    Component = "div",
    HeaderComponent = "h2",
    ContentComponent = "div",
    FooterComponent = "div",
    headerClassName,
    contentClassName,
    footerClassName,
    noHeaderWrap = false,
    noContentWrap = false,
    noFooterWrap = false,
    loading,
    loaderProps
}: BlockProps) {
    const controls = propsControls && propsControls.length ? <ul className={classes.controls}>
        {propsControls.map((control, k) => <li key={k}>{control}</li>)}
    </ul> : null;

    propsHeader = propsHeader && <span className={classes.headerContent}>{propsHeader}</span>;
    propsFooter = propsFooter && <span className={classes.footerContent}>{propsFooter}</span>;

    const header = controls && controlsPlacement === "header" ?  <>
        {propsHeader}
        {controls}
    </> : propsHeader;

    const footer = controls && controlsPlacement === "footer" ?  <>
        {propsFooter}
        {controls}
    </> : propsFooter;

    const content = !loading || propsContent || children
        ? propsContent || children
        : <Loader {...loaderProps}/>;

    return <Component
        className={classNames(propsClassName, classes.block, controls ? classes.withControls : false)}
    >

        {header ? (noHeaderWrap ? header : <HeaderComponent className={classNames(headerClassName, classes.header)}>
            {header}
        </HeaderComponent>) : null}
        {content ? (noContentWrap ? content : <ContentComponent className={classNames(contentClassName, classes.content)}>
            {content}
        </ContentComponent>) : null}
        {footer ? (noFooterWrap ? footer : <FooterComponent className={classNames(footerClassName, classes.footer)}>
            {footer}
        </FooterComponent>) : null}
    </Component>;
}
import {Spin} from "antd";
import classNames from "classnames";
import type {ReactNode} from "react";
import {capitalize} from "~/lib";

import classes from "./Loader.module.pcss";
import type {LoaderProps} from "./Loader.props";

export default function Loader({
    className: propsClassName,
    type = "text",
    animate = true,
    position = "relative",
    loadingText = "loading",
    forceWrap = false,
    ...props
}: LoaderProps) {
    let loader: ReactNode = null
    let wrap: boolean = forceWrap
    switch (type) {
        case "text":
            wrap = true
            loader = <>
                {loadingText}
                <span className={"" + classes.dot}>.</span>
                <span className={"" + classes.dot}>.</span>
                <span className={"" + classes.dot}>.</span>
            </>
            break;
        case "spin":
            loader = <Spin
                {...props}
                description={props.description || loadingText}
            />
            break;
    }
    

    const loaderClassNames: (string| boolean)[] = [
        classes.loader,
        classes[`position${capitalize(position)}`] || false,
    ];
    if (animate) {
        loaderClassNames.push(classes.animate);
    }

    return loader ? (
        wrap
            ? <span className={classNames(propsClassName, loaderClassNames)}>
                <span className={"" + classes.container}>{loader}</span>
            </span>
            : loader
    ) : null;
}

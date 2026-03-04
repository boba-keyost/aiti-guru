import classNames from "classnames";
import type {ReactNode} from "react";

import classes from "./Loader.module.pcss";
import type {LoaderProps} from "./Loader.props";

export default function Loader({
    className: propsClassName,
    animate = true,
    position = "relative",
    loadingText = "loading"
}: LoaderProps) {
    const loader: ReactNode = <>
        {loadingText}
        <span className={"" + classes.dot}>.</span>
        <span className={"" + classes.dot}>.</span>
        <span className={"" + classes.dot}>.</span>
    </>;

    const loaderClassNames: string[] = [
        classes.loader,
        classes[`position-${position}`],
    ];
    if (animate) {
        loaderClassNames.push(classes.animate);
    }

    return loader ? <span className={classNames(propsClassName, loaderClassNames)}>
        <span className={"" + classes.container}>
            {loader}
        </span>
    </span> : null;
}

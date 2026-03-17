import {Typography} from "antd";
import classNames from "classnames";
import type {MouseEvent} from "react";
import {useLinkClickHandler, useMatch, useResolvedPath} from "react-router";
import {composeURLString} from "~/lib";

import classes from "./Link.module.pcss"

import type {LinkProps} from "./Link.props"

export default function Link({
    className: propsClassName,
    to,
    href,
    native,
    target,
    replace: replaceProp,
    unstable_mask,
    state,
    preventScrollReset,
    relative,
    viewTransition,
    unstable_defaultShouldRevalidate,
    unstable_useTransitions,
    onClick,
    ...props
 }: LinkProps) {
    if (href) {
        to = href
        native = true
    }
    const resolved = useResolvedPath(to);
    const match = useMatch({ path: resolved.pathname, end: true });
    
    const routerClickHandler = useLinkClickHandler(
        to,
        {
            target,
            replace: replaceProp,
            unstable_mask,
            state,
            preventScrollReset,
            relative,
            viewTransition,
            unstable_defaultShouldRevalidate,
            unstable_useTransitions,
        }
    )
    
    const clickHandler = (e: MouseEvent<HTMLAnchorElement>) => {
        let ret: unknown
        if (onClick) {
            ret = onClick(e)
        }
        if (!e.defaultPrevented && !native) {
            ret = routerClickHandler(e)
        }
        return ret
    }
    
    return <Typography.Link {...props} className={classNames(propsClassName, classes.link, match ? classes.active : false)} href={composeURLString(resolved)} onClick={clickHandler}/>
}
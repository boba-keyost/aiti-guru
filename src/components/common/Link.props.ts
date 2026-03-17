import type {LinkProps as AntdLinkProps} from "antd/lib/typography/Link"
import type {ElementType} from "react";
import * as React from "react";
import type {LinkProps as RouterLinkProps} from "react-router"

import type {ComponentProps} from "~/component.props";

type t = "className" | keyof React.AnchorHTMLAttributes<HTMLAnchorElement>
export type LinkProps<T extends ElementType = "a">  = ComponentProps<T>
    & Omit<RouterLinkProps, t>
    & Omit<AntdLinkProps, "className" | "onBlur" | "onClick" | "onFocus" >
    & {
        native?: boolean,
        unstable_useTransitions?: boolean,
    }
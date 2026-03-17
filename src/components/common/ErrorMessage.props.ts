import type {SerializedError} from "@reduxjs/toolkit";
import type {FetchBaseQueryError} from "@reduxjs/toolkit/query/react";
import type {ReactNode} from "react";
import type {ComponentProps} from "~/component.props";

export type ErrorMessage = string | Error | FetchBaseQueryError | SerializedError;

export interface ErrorMessageProps extends Omit<ComponentProps, "prefix">{
    error?: ErrorMessage | ErrorMessage[]
    prefix?: ReactNode
    suffix?: ReactNode
    skipErrCodes?: boolean,
    noWrap?: boolean
}
import type {ComponentProps} from "~/component.props";
import {ErrorBoundaryProps as ReactErrorBoundaryProps} from "react-error-boundary";
import {StackFrame} from "stacktrace-js";

export type ErrorBoundaryProps = ComponentProps & {
    onReset?: ReactErrorBoundaryProps["onReset"]
}

export interface ErrorStackRow{
    columnNumber: StackFrame["columnNumber"],
    fileName: StackFrame["fileName"],
    functionName: StackFrame["functionName"],
    lineNumber: StackFrame["lineNumber"],
}
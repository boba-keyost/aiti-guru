import type {ReactNode} from "react";
import {ErrorBoundary as ReactErrorBoundary, type FallbackProps} from "react-error-boundary";
import {isDev} from "~/lib";
import Block from "../common/Block";
import classes from "./ErrorBoundary.module.pcss";
import type {ErrorBoundaryProps} from "./ErrorBoundary.props";

function ErrorBoundaryFallback(props: FallbackProps) {
    const {error: propsError, resetErrorBoundary} = props;
    const error: Error = typeof propsError === "object" && propsError instanceof Error ? propsError : new Error(propsError + "");

    const controls: ReactNode[] = [];
    if (resetErrorBoundary) {
        controls.push(<button
            onClick={resetErrorBoundary}
            type="button"
        >
            Try to reset error
        </button>);
    }

    return <Block
        className={classes.errorBoundaryMessage}
        header="Error occurred during component rendering"
        headerClassName={classes.header}
        controls={controls}
    >
        <p className={classes.errorDescription}>{error.message}</p>
        {isDev() && error.stack ? <pre className={classes.errorStack}>{error.stack}</pre> : null}
    </Block>;
}

export default function ErrorBoundary({children, onReset}: ErrorBoundaryProps) {
    return <ReactErrorBoundary
        FallbackComponent={ErrorBoundaryFallback}
        onReset={onReset}
    >
        {children}
    </ReactErrorBoundary>;
}
import "reset-css/reset.css";
import "~/styles/main.pcss";
import "~/styles/variables.pcss";
import {useLocation, useMatches} from "react-router";
import ErrorBoundary from "~/components/templates/ErrorBoundary";
import Page from "~/components/templates/Page";

import classes from "./Wrapper.module.pcss";
import type {WrapperProps} from "./Wrapper.props";

export default function Wrapper({
    ...props
}: WrapperProps) {
    const location = useLocation();
    const matches = useMatches();

    return <div className={classes["app-wrapper"]}>
        <ErrorBoundary>
            <Page {...props} location={location} matches={matches} />
        </ErrorBoundary>
    </div>;
}
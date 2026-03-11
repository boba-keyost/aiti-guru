import "reset-css/reset.css";
import "~/styles/main.pcss";
import "~/styles/variables.pcss";
import {useLocation, useMatches} from "react-router";
import {useLazyGetAuthMeQuery} from "~/api/authAPI";
import ErrorBoundary from "~/components/templates/ErrorBoundary";
import Page from "~/components/templates/Page";

import classes from "./Wrapper.module.pcss";
import type {WrapperProps} from "./Wrapper.props";

export default function Wrapper({
    ...props
}: WrapperProps) {
    const location = useLocation();
    const matches = useMatches();

    const [getAuthMeQuery, {isLoading, error: curUserError, data: curUser}] = useLazyGetAuthMeQuery();

    return <div className={classes.appWrapper}>
        <ErrorBoundary>
            <button type="button" disabled={isLoading} onClick={() => getAuthMeQuery()}>get user</button>
            {curUser ? <pre>{JSON.stringify({curUser, curUserError}, null, ' ')}</pre> : null}
            <Page {...props} location={location} matches={matches} />
        </ErrorBoundary>
    </div>;
}
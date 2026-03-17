import "reset-css/reset.css";
import "~/styles/main.pcss";
import "~/styles/variables.pcss";
import '@fontsource-variable/cairo';

import {App, ConfigProvider, Layout, theme} from 'antd';
import {useContext} from "react";
import {useLocation, useMatches} from "react-router";
import ErrorBoundary from "~/components/templates/ErrorBoundary";
import Header from "~/components/templates/Header";
import Page from "~/components/templates/Page";
import {AppContext} from "~/context/AppContext";

import classes from "./Wrapper.module.pcss";
import type {WrapperProps} from "./Wrapper.props";

export default function Wrapper({
    ...props
}: WrapperProps) {
    const location = useLocation();
    const matches = useMatches();
    
    const {popupContainer, messageContextHolder} = useContext(AppContext);

    return <ConfigProvider prefixCls="antd" theme={{
        cssVar: {
            prefix: "antd",
            key: classes.antdCssVar,
        },
        algorithm: theme.compactAlgorithm,
    }}>
        <App className={classes.appWrapper}>
            <ErrorBoundary>
                <Layout className={classes.layout}>
                    <Header  className={classes.header}/>
                    <Page {...props} className={classes.content} location={location} matches={matches} />
                </Layout>
            </ErrorBoundary>
            {messageContextHolder}
            <div className={classes.popupContainer} ref={popupContainer}></div>
        </App>
    </ConfigProvider>;
}
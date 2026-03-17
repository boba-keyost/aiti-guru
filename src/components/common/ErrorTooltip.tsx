import {CloseOutlined} from "@ant-design/icons";
import {Button, Tooltip} from 'antd'
import classNames from "classnames";
import {useContext, useState} from "react";
import ErrorMessage from "~/components/common/ErrorMessage";
import {AppContext} from "~/context/AppContext";

import classes from './ErrorTooltip.module.pcss'
import type {ErrorTooltipProps} from './ErrorTooltip.props'

export default function ErrorTooltip({
    className: propsClassName,
    classes: propsClasses,
    open,
    defaultOpen,
    error,
    children
}: ErrorTooltipProps) {
    const {popupContainer} = useContext(AppContext);
    const [closed, setClosed] = useState<boolean>(false)
    return <Tooltip
        classNames={{
            root: classNames(propsClassName, classes.errorTooltip, propsClasses?.errorTooltip || false),
            container: classes.container,
        }}
        color="red"
        trigger={[]}
        defaultOpen={defaultOpen}
        open={!closed && open && !!error}
        title={<>
            <Button type="text" className={classes.close} onClick={() => setClosed(true)} icon={<CloseOutlined />}/>
            <ErrorMessage className={classes.content} classes={propsClasses} error={error} noWrap/>
        </>}
        getPopupContainer={popupContainer ? () => popupContainer.current as NonNullable<typeof popupContainer.current> : undefined}
    >
        {children}
    </Tooltip>
}
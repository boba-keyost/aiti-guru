import type {MessageInstance} from "antd/es/message/interface";
import * as React from "react";
import {type MutableRefObject} from "react";

export type ContainerRefElementType = HTMLDivElement | null;

export type ContainerRefType = MutableRefObject<ContainerRefElementType>

export interface AppContextProps {
    popupContainer?: ContainerRefType,
    messageApi?: MessageInstance,
    messageContextHolder?: React.ReactElement,
}
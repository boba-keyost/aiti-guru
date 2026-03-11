import type {ReactNode} from "react";
import type {ComponentProps} from "~/component.props";

export interface DetailsField<ContentType = ReactNode, FieldType = string> {
    field?: FieldType,
    title? : string | null,
    content?: ContentType
}

export interface DetailsProps<ContentType = ReactNode, FieldType = string> extends ComponentProps {
    details: DetailsField<ContentType, FieldType>[],
    separator?: ReactNode,
}
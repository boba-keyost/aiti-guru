import type {ElementType, ReactNode} from "react";
import type {ComponentProps} from "~/component.props";
import type {LoaderProps} from "~/components/common/Loader.props";

export type BlockComponent = ElementType | undefined;
export type HeaderComponent = ElementType | undefined;
export type ContentComponent = ElementType | undefined;
export type FooterComponent = ElementType | undefined;

export type BlockProps<
    ComponentType extends BlockComponent = BlockComponent,
    HeaderComponentType extends HeaderComponent = HeaderComponent,
    ContentComponentType extends ContentComponent = ContentComponent,
    FooterComponentType extends FooterComponent = FooterComponent,
> = ComponentProps & {
    header?: ReactNode,
    content?: ReactNode,
    footer?: ReactNode,
    controls?: ReactNode[],
    controlsPlacement?: "header" | "footer"
    Component?: ComponentType,
    HeaderComponent?: HeaderComponentType,
    ContentComponent?: ContentComponentType,
    FooterComponent?: FooterComponentType,
    headerClassName?: ComponentProps["className"],
    metaClassName?: ComponentProps["className"],
    contentClassName?: ComponentProps["className"],
    footerClassName?: ComponentProps["className"],
    noHeaderWrap?: boolean,
    noContentWrap?: boolean,
    noFooterWrap?: boolean,
    loaderProps?: Partial<LoaderProps>,
    loading?: boolean,
}
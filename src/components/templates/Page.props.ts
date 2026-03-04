import type {Location, UIMatch} from "react-router"
import type {ComponentProps} from "~/component.props";


export interface PagePropsCommon extends ComponentProps {
    location?: Location,
    matches?: UIMatch[],
    tpl: string,
}

export type PageProps = PagePropsCommon

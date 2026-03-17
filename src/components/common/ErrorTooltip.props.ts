import type {ErrorMessageProps} from "~/components/common/ErrorMessage.props";

export interface ErrorTooltipProps extends ErrorMessageProps{
    open?: boolean
    defaultOpen?: boolean
}
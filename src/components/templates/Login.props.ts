import type {ComponentProps} from "~/component.props";

export interface LoginProps extends ComponentProps{
    retUrl?: string,
    onSuccess?: () => Promise<void>
}
import type {ComponentProps} from "~/component.props";

export interface LoginProps extends ComponentProps{
    retURL?: string,
    onSuccess?: () => Promise<void>
}
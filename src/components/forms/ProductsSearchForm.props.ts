import type {FormComponentProps} from "~/component.props";

export type ProductsSearchValues = {
    q: string,
};

export interface ProductsSearchFormProps extends FormComponentProps<ProductsSearchValues> {
    initialValues: ProductsSearchValues,
}
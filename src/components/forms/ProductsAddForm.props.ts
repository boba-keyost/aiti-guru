import type {ProductModifyParams} from "~/api/productsAPI.types";
import type {FormComponentProps} from "~/component.props";

export type ProductsAddValues = ProductModifyParams;

export interface ProductsAddFormProps extends FormComponentProps<ProductsAddValues> {
    initialValues: ProductsAddValues,
}
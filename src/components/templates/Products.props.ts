import type {GetProductsSearchRequest, PaginationParams} from "~/api/productsAPI.types";
import type {ComponentProps} from "~/component.props";

export interface ProductFilterProps {
    query: GetProductsSearchRequest,
    pagination: PaginationParams,
    ratingBoundary?: number,
    ratingMax?: number,
    spinnerShortDelay?: number,
    spinnerDelay?: number,
    loading?: boolean
    openAddForm?: boolean
}

export interface ProductsProps extends ComponentProps, ProductFilterProps{}
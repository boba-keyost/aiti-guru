// noinspection JSUnusedGlobalSymbols

export type GetProductsRequest = ProductListParams
export type GetProductsResponse = ProductsResponse

export type GetProductRequest = number
export type GetProductResponse = ProductPayload

export type GetProductsSearchRequest = {
    q: string,
} & ProductListParams
export type GetProductsSearchResponse = ProductsResponse

export type GetProductsCategoriesRequest = void
export type GetProductsCategoriesResponse = ProductCategoryPayload[]

export type GetProductsCategoriesListRequest = void
export type GetProductsCategoriesListResponse = ProductCategoryPayload["slug"][]

export type GetProductsByCategoryRequest = {
    category: string,
} & ProductListParams
export type GetProductsByCategoryResponse = ProductsResponse

export type PostProductRequest = ProductModifyParams
export type PostProductResponse = ProductPayload

export type PutProductRequest = {
    "product-id": number,
    params: ProductModifyParams
}
export type PutProductResponse = ProductPayload

export type DeleteProductRequest = number
export type DeleteProductResponse = {
    isDeleted: boolean,
    deletedOn: "string"
}

export type ProductListParams = PaginationParams & SelectParams & SortParams

export type ProductsResponse = {
    products: ProductPayload[],
} & PaginationPayload

export type ProductField = keyof ProductPayload

export type SelectParams = {
    select?: Exclude<ProductField, "id">,
}

export type SortParams = {
    sortBy?: ProductField,
    order?: "asc" | "desc"
}

export type PaginationPayload = PaginationParams & {
    total?: number
}

export type PaginationParams = {
    limit?: number,
    skip?: number,
}

export type ProductReviewPayload = {
    "rating": number,
    "comment"?: string,
    "date"?: string,
    "reviewerName"?: string,
    "reviewerEmail"?: string
}

export type ProductMetaPayload = {
    "createdAt"?: string,
    "updatedAt"?: string,
    "barcode"?: string,
    "qrCode"?: string
}

export type ProductModifyParams = {
    "title": string,
    "description"?: string,
    "category"?: string,
    "price"?: number,
    "discountPercentage"?: number,
    "rating"?: number,
    "stock"?: number,
    "brand"?: string,
    "thumbnail"?: string,
    "images"?: string[]
}

export type ProductPayload = {
    "id": number,
    "tags"?: string[],
    "sku"?: string,
    "weight"?: number,
    "dimensions"?: {
        "width"?: number,
        "height"?: number,
        "depth"?: number
    },
    "warrantyInformation"?: string,
    "shippingInformation"?: string,
    "availabilityStatus"?: string,
    "reviews"?: ProductReviewPayload[],
    "returnPolicy"?: string,
    "minimumOrderQuantity"?: number,
    "meta"?: ProductMetaPayload,
} & ProductModifyParams

export type ProductCategoryPayload = {
    slug: string,
    name?: string,
    url?: string,
}
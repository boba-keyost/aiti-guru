// noinspection JSUnusedGlobalSymbols

import {baseAPI as api} from "~/api/baseAPI";
import type {
    DeleteProductRequest,
    DeleteProductResponse,
    GetProductRequest,
    GetProductResponse,
    GetProductsByCategoryRequest,
    GetProductsByCategoryResponse,
    GetProductsCategoriesListRequest,
    GetProductsCategoriesListResponse,
    GetProductsCategoriesRequest,
    GetProductsCategoriesResponse,
    GetProductsRequest,
    GetProductsResponse,
    GetProductsSearchRequest,
    GetProductsSearchResponse,
    PostProductRequest,
    PostProductResponse,
    ProductListParams,
    PutProductRequest,
    PutProductResponse
} from "~/api/productsAPI.types";
import {TagProduct} from "~/constants/Tags";

const getQueryArgListTag = (queryArg: ProductListParams): string => {
    return `list:${queryArg.select||"all"}:sort-${queryArg.sortBy||"default"}-${queryArg.order||"default"}:pagination-${queryArg.limit}-${queryArg.skip}`
}

const injectedRtkApi = api.injectEndpoints({
    endpoints: (build) => ({
        getProducts: build.query<
            GetProductsResponse,
            GetProductsRequest
        >({
            query: (queryArg) => ({
                url: `/products`,
                params: queryArg
            }),
            providesTags: (_resp, err, queryArg) => !err ? [{type: TagProduct, id: getQueryArgListTag(queryArg)}] : [],
        }),
        getProduct: build.query<
            GetProductResponse,
            GetProductRequest
        >({
            query: (queryArg) => ({
                url: `/product/${queryArg}`
            }),
            providesTags: (product, err) => !err ? [{type: TagProduct, id: product && product.id}] : [],
        }),
        getProductsSearch: build.query<
            GetProductsSearchResponse,
            GetProductsSearchRequest
        >({
            query: (queryArg) => ({
                url: `/products/search`,
                params: queryArg
            }),
            providesTags: (_resp, err, queryArg) => !err ? [{type: TagProduct, id: getQueryArgListTag(queryArg) + `:search-${queryArg.q}`}] : [],
        }),
        getProductsCategories: build.query<
            GetProductsCategoriesResponse,
            GetProductsCategoriesRequest
        >({
            query: () => ({url: `/products/categories`}),
            providesTags: (_resp, err) => !err ? [{type: TagProduct, id: "categories"}] : [],
        }),
        getProductsCategoriesList: build.query<
            GetProductsCategoriesListResponse,
            GetProductsCategoriesListRequest
        >({
            query: () => ({url: `/products/category-list`}),
            providesTags: (_resp, err) => !err ? [{type: TagProduct, id: "category-list"}] : [],
        }),
        getProductsByCategory: build.query<
            GetProductsByCategoryResponse,
            GetProductsByCategoryRequest
        >({
            query: (queryArg) => ({
                url: `/products/category/${queryArg.category}`,
                params: queryArg
            }),
            providesTags: (_resp, err, queryArg) => !err ? [{type: TagProduct, id: getQueryArgListTag(queryArg) + `:category-${queryArg}`}] : [],
        }),
        postProduct: build.mutation<
            PostProductResponse,
            PostProductRequest
        >({
            query: (queryArg) => ({
                url: "/products",
                method: "POST",
                body: queryArg,
            }),
            invalidatesTags: (product, err) => !err ? [{type: TagProduct, id: product && product.id}] : [],
        }),
        putProduct: build.mutation<
            PutProductResponse,
            PutProductRequest
        >({
            query: (queryArg) => ({
                url: `/products/${queryArg["product-id"]}`,
                method: "PUT",
                body: queryArg.params,
            }),
            invalidatesTags: (product, err) => !err ? [{type: TagProduct, id: product && product.id}] : [],
        }),
        deleteProduct: build.mutation<
            DeleteProductResponse,
            DeleteProductRequest
        >({
            query: (queryArg) => ({
                url: `/products/${queryArg}`,
                method: "DELETE",
            }),
            invalidatesTags: (resp, err, queryArg) => resp && resp.isDeleted && !err ? [{type: TagProduct, id: queryArg}] : [],
        }),
    }),
    overrideExisting: false,
});
export { injectedRtkApi as productsAPI };
export const {
    useDeleteProductMutation,
    useGetProductQuery,
    useGetProductsByCategoryQuery,
    useGetProductsCategoriesListQuery,
    useGetProductsCategoriesQuery,
    useGetProductsQuery,
    useGetProductsSearchQuery,
    useLazyGetProductQuery,
    useLazyGetProductsByCategoryQuery,
    useLazyGetProductsCategoriesListQuery,
    useLazyGetProductsCategoriesQuery,
    useLazyGetProductsQuery,
    useLazyGetProductsSearchQuery,
    usePostProductMutation,
    usePutProductMutation
} = injectedRtkApi;

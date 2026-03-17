// noinspection JSUnusedGlobalSymbols

import type {InfiniteQueryConfigOptions} from "@reduxjs/toolkit/query";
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
    PaginationParams,
    PaginationPayload,
    PostProductRequest,
    PostProductResponse,
    ProductListParams,
    PutProductRequest,
    PutProductResponse
} from "~/api/productsAPI.types";
import {TagProduct} from "~/constants/Tags";

const getQueryArgListTag = (queryArg: ProductListParams): string => {
    return `list:${queryArg.select||"all"}:sort-${queryArg.sortBy||"default"}-${queryArg.order||"default"}`
}

function getInfiniteQueryOptions<ResultType extends PaginationPayload, QueryArg>(initialPageParam: PaginationParams = {limit: 10, skip: 0}): InfiniteQueryConfigOptions<ResultType, PaginationParams, QueryArg> {
    return {
        initialPageParam,
        maxPages: 1,
        getNextPageParam: (
            lastPage,
            _allPages,
            lastPageParam,
        ) => {
            const skip = (lastPageParam.skip || 0) + (lastPageParam.limit || 0)
            if (lastPage?.total && skip > lastPage?.total) {
                return undefined
            }
            return {
                ...lastPageParam,
                skip,
            }
        },
        getPreviousPageParam: (
            _,
            _allPages,
            firstPageParam,
        ) => {
            const skip = (firstPageParam?.skip || 0) - (firstPageParam?.limit || 0)
            if (skip < 0) {
                return undefined
            }
            return {
                ...firstPageParam,
                skip,
            }
        },
    }
}

const injectedRtkApi = api.injectEndpoints({
    endpoints: (build) => ({
        getProducts: build.infiniteQuery<
            GetProductsResponse,
            GetProductsRequest,
            PaginationParams
        >({
            infiniteQueryOptions: getInfiniteQueryOptions(),
            query: ({queryArg, pageParam}) => ({
                url: `/products`,
                params: {...queryArg, ...pageParam}
            }),
            providesTags: (_resp, err, queryArg) => !err ? [{type: TagProduct, id: getQueryArgListTag(queryArg)}] : [],
            extraOptions: {
                authRequired: true,
            },
        }),
        getProduct: build.query<
            GetProductResponse,
            GetProductRequest
        >({
            query: (queryArg) => ({
                url: `/product/${queryArg}`
            }),
            providesTags: (product, err) => !err ? [{type: TagProduct, id: product && product.id}] : [],
            extraOptions: {
                authRequired: true,
            },
        }),
        getProductsSearch: build.infiniteQuery<
            GetProductsSearchResponse,
            GetProductsSearchRequest,
            PaginationParams
        >({
            infiniteQueryOptions: getInfiniteQueryOptions(),
            query: ({queryArg, pageParam}) => ({
                url: `/products/search`,
                params: {...queryArg, ...pageParam}
            }),
            providesTags: (_resp, err, queryArg) => !err ? [{type: TagProduct, id: getQueryArgListTag(queryArg) + `:search-${queryArg.q}`}] : [],
            extraOptions: {
                authRequired: true,
            },
        }),
        getProductsCategories: build.query<
            GetProductsCategoriesResponse,
            GetProductsCategoriesRequest
        >({
            query: () => ({url: `/products/categories`}),
            providesTags: (_resp, err) => !err ? [{type: TagProduct, id: "categories"}] : [],
            extraOptions: {
                authRequired: true,
            },
        }),
        getProductsCategoriesList: build.query<
            GetProductsCategoriesListResponse,
            GetProductsCategoriesListRequest
        >({
            query: () => ({url: `/products/category-list`}),
            providesTags: (_resp, err) => !err ? [{type: TagProduct, id: "category-list"}] : [],
            extraOptions: {
                authRequired: true,
            },
        }),
        getProductsByCategory: build.infiniteQuery<
            GetProductsByCategoryResponse,
            GetProductsByCategoryRequest,
            PaginationParams
        >({
            infiniteQueryOptions: getInfiniteQueryOptions(),
            query: ({queryArg, pageParam}) => ({
                url: `/products/category/${queryArg.category}`,
                params: {...queryArg, ...pageParam}
            }),
            providesTags: (_resp, err, queryArg) => !err ? [{type: TagProduct, id: getQueryArgListTag(queryArg) + `:category-${queryArg}`}] : [],
            extraOptions: {
                authRequired: true,
            },
        }),
        postProduct: build.mutation<
            PostProductResponse,
            PostProductRequest
        >({
            query: (queryArg) => ({
                url: "/products/add",
                method: "POST",
                body: queryArg,
            }),
            invalidatesTags: (product, err) => !err ? [{type: TagProduct, id: product && product.id}] : [],
            extraOptions: {
                authRequired: true,
            },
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
            extraOptions: {
                authRequired: true,
            },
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
            extraOptions: {
                authRequired: true,
            },
        }),
    }),
    overrideExisting: false,
});
export { injectedRtkApi as productsAPI };
export const {
    useDeleteProductMutation,
    useGetProductQuery,
    useGetProductsByCategoryInfiniteQuery,
    useGetProductsCategoriesListQuery,
    useGetProductsCategoriesQuery,
    useGetProductsInfiniteQuery,
    useGetProductsSearchInfiniteQuery,
    useLazyGetProductQuery,
    useLazyGetProductsCategoriesListQuery,
    useLazyGetProductsCategoriesQuery,
    usePostProductMutation,
    usePutProductMutation
} = injectedRtkApi;
import {
    CaretDownOutlined,
    CaretUpOutlined,
    EllipsisOutlined,
    FileImageOutlined,
    PlusCircleOutlined,
    PlusOutlined,
    ReloadOutlined
} from "@ant-design/icons";
import {Avatar, Button, Card, Empty, Flex, Modal, Space, Table, Typography} from "antd";
import type {ColumnType} from "antd/es/table/interface";
import classNames from "classnames";
import {FORM_ERROR} from "final-form";
import {
    type MouseEvent,
    type MouseEventHandler,
    type ReactElement,
    type ReactNode,
    useContext,
    useRef,
    useState
} from "react";
import type {FormRenderProps as ReactFinalFormRenderProps} from "react-final-form/dist/types";
import {useNavigate} from "react-router";
import {useGetProductsSearchInfiniteQuery, usePostProductMutation} from "~/api/productsAPI";
import type {
    GetProductsSearchRequest,
    PaginationParams,
    ProductField,
    ProductPayload,
    ProductReviewPayload,
    ProductsResponse
} from "~/api/productsAPI.types";
import Link from "~/components/common/Link";
import Loader from "~/components/common/Loader";
import ProductsAddForm from "~/components/forms/ProductsAddForm";
import type {ProductsAddValues} from "~/components/forms/ProductsAddForm.props";
import ProductsSearchForm from "~/components/forms/ProductsSearchForm";
import type {ProductsSearchValues} from "~/components/forms/ProductsSearchForm.props";
import {AppContext} from "~/context/AppContext";
import {queryStringify} from "~/lib";

import classes from "./Products.module.pcss";
import type {ProductFilterProps, ProductsProps} from "./Products.props";

const availableSortFields: ProductField[] = ["title", "brand", "sku", "price"]

export function prepareFilterProps(searchParams: URLSearchParams): ProductFilterProps {
    const query: GetProductsSearchRequest = {
        q: undefined,
        sortBy: undefined,
        order: undefined,
    }
    const pagination: PaginationParams = {
        limit: undefined,
        skip: undefined,
    }
    if (searchParams) {
        for (const f of [...Object.keys(query), ...Object.keys(pagination)]) {
            if (searchParams.has(f)) {
                const val = searchParams.get(f)
                if (val === null) {
                    continue
                }
                switch (f) {
                    case "limit":
                    case "skip": {
                        const vNum = Number(val)
                        if (isNaN(vNum) || vNum < 0) {
                            continue
                        }
                        if (f === "limit" && vNum === 0) {
                            continue
                        }
                        pagination[f] = vNum
                        break;
                    }
                    case "q":
                        query[f] = val
                        break;
                    case "sortBy": {
                        const lVal = val.toLowerCase() as ProductField
                        if (availableSortFields.includes(lVal)) {
                            query[f] = lVal
                        }
                        break;
                    }
                    case "order":
                        query[f] = val.toLowerCase() === "desc" ? "desc" : "asc"
                        break;
                }
            }
        }
    }

    return {query, pagination}
}

export default function Products({
    className: propsClassName,
    query = {
        q: undefined,
        sortBy: undefined,
        order: undefined,
    },
    pagination: propsPagination = {
        limit: 10,
        skip: 0,
    },
    ratingBoundary = 3,
    ratingMax = 5,
    spinnerShortDelay = 0,
    spinnerDelay = 300,
    ...props
}: ProductsProps) {
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(props.loading || false)
    const [openAddForm, setOpenAddForm] = useState<boolean>(props.openAddForm || false)
    const addFormRef = useRef<ReactFinalFormRenderProps<ProductsAddValues>["form"]>();
    const [postProduct, {isLoading: postProductIsLoading}] = usePostProductMutation()
    const {popupContainer} = useContext(AppContext);
    const {messageApi} = useContext(AppContext);
    
    const pagination = {...propsPagination}
    if (!pagination.skip || pagination.skip < 0) {
        pagination.skip = 0
    }
    if (!pagination.limit || pagination.limit <= 0) {
        pagination.limit = 10
    }
    const { data, fetchNextPage, fetchPreviousPage, refetch, isFetchingNextPage, isFetchingPreviousPage, isLoading} = useGetProductsSearchInfiniteQuery(
        query,
        {
            pollingInterval: 10000,
            skipPollingIfUnfocused: true,
            initialPageParam: pagination,
        }
    )
    
    const queryParams = {
        ...query,
        ...pagination,
    }
    
    const searchHandle = async (values: ProductsSearchValues) => {
        const query: Partial<ProductsSearchValues> = {...queryParams, q: values.q}
        if (query.q === "") {
            delete query.q
        }
        await navigate('?' + queryStringify(query));
    };
    
    const addProductHandle = async (values: ProductsAddValues) => {
        const resp = await postProduct({
            "title": values.title,
            "sku": values.sku,
            "category": values.category,
            "price": Number(values.price),
            "brand": values.brand,
        });
        if (resp.error) {
            return {[FORM_ERROR]: resp.error};
        } else if (resp.data) {
            messageApi?.success(`Товар ${resp.data.title} успешно добавлен!`, 3)
        }
    };
    
    const switchAddOpenHandle = (mode: boolean, eventHandler?: MouseEventHandler) => async (e: MouseEvent) => {
        if (eventHandler) {
            await eventHandler(e)
        }
        setOpenAddForm(mode)
        await navigate('?' + queryStringify({...queryParams, add: mode ? "" : undefined}));
    };

    let total = 0;
    const products = data?.pages ? data?.pages.reduce<ProductPayload[]>(
        (products, resp: ProductsResponse): ProductPayload[] => {
            if (resp?.total) {
                total = resp.total
            }
            if (resp?.products) {
                products.push(...resp.products)
            }
            return products
        },
        []
    ) : [];
    const totalPages = Math.ceil(total / (pagination.limit)) + 1;
    const [currentPage, setCurrentPage] = useState<number>(Math.ceil(pagination.skip / (pagination.limit)) + 1)

    const { Text, Title } = Typography;
    const { Meta } = Card;
    

    const columns: ColumnType<ProductPayload>[] = [
        {
            title: 'Наименование',
            dataIndex: 'title',
            align: "left",
            render: (title?: string, product?: ProductPayload) => <Card className={classes.productCard} size="small" variant="borderless" type="inner"><Meta
                title={title}
                avatar={product?.images?.length ? <Avatar src={product.images[0]} alt={title} icon={<FileImageOutlined />} shape="square"/> : undefined}
                description={product?.category}
            /></Card>
        },
        {
            title: 'Вендор',
            dataIndex: 'brand',
            align: "center",
            render: (vendor: string) => <Text className={classes.vendor}>{vendor}</Text>
        },
        {
            title: 'Артикул',
            dataIndex: 'sku',
            align: "center"
        },
        {
            title: 'Оценка',
            dataIndex: 'reviews',
            align: "center",
            render: (reviews?: ProductReviewPayload[]) => {
                const multiplier = ratingMax / 5
                const avgRating = reviews && reviews.length > 0 ? reviews.reduce((rating, review) => rating + review.rating, 0) / reviews.length * multiplier: -1
                return <Space.Compact  className={classes.rating}>
                    {avgRating >= 0
                        ? <><Text className={classNames(classes.avg)} type={avgRating <= ratingBoundary ? "danger" : undefined}>{avgRating.toFixed(1)}</Text><Text> / </Text><Text className={classes.max}>{ratingMax}</Text></>
                        : <Text className={classes.na} disabled>б/о</Text>
                    }
                </Space.Compact>
            },
        },
        {
            title: 'Цена, ₽',
            align: "center",
            dataIndex: 'price',
            render: (price: number) => {
                const priceFloor = Math.floor(price)
                const decimals = price - priceFloor
                const priceFloorStr = priceFloor.toString()
                const floorParts: string[] = []
                for (let i = priceFloorStr.length; i > 0; i -= 3) {
                    floorParts.unshift(priceFloorStr.substring(i > 3 ? i - 3 : 0, i))
                }
                return <Space.Compact className={classes.price}>
                    <Text className={classes.int}>{floorParts.join(' ')}</Text>
                    <Text className={classes.decimals} type="secondary">, {decimals.toFixed(2).substring(2)}</Text>
                </Space.Compact>
            }
        },
        {
            key: 'controls',
            align: "center",
            render: () => <Space className={classes.controls} size="medium">
                <Button className={classes.add} shape="round" type="primary" icon={<PlusOutlined />} />
                <Button className={classes.more} shape="circle" icon={<EllipsisOutlined />} />
            </Space>
        },
    ];
    columns.forEach((col: ColumnType<ProductPayload>) => {
        if (!col.render) {
            col.render = (t) => <Text>{t}</Text>
        }
        if (col.dataIndex && availableSortFields.includes(col.dataIndex as ProductField)) {
            const ASC = "ascend"
            const DESC = "descend"
            col.sorter = () => 0
            if (query.sortBy === col.dataIndex) {
                col.sortOrder = query.order === "asc" ? ASC : DESC
            }
            col.sortIcon = ({sortOrder}) => {
                const linkParams = {
                    ...queryParams,
                    sortBy: col.dataIndex,
                    order: sortOrder === ASC ? 'desc' : 'asc',
                    skip: 0
                }
                return <Link className={classes.sorter} to={'?' + queryStringify(linkParams)}>
                    <Space.Compact vertical className={classes.arrows}>
                        <CaretUpOutlined className={classNames(classes.up, sortOrder === ASC && classes.active)}/>
                        <CaretDownOutlined className={classNames(classes.down, sortOrder === DESC && classes.active)} />
                    </Space.Compact>
                </Link>
            }
        }
    })

    return <>
        <Modal
            title="Добавить товар"
            closable={{ 'aria-label': 'Custom Close Button' }}
            open={openAddForm}
            okButtonProps={{ disabled: postProductIsLoading }}
            cancelButtonProps={{ disabled: postProductIsLoading }}
            footer={(_originNode, {OkBtn, CancelBtn}) => <Flex className={classes.productsAddFormFooter}><OkBtn /> <CancelBtn /></Flex>}
            onOk={switchAddOpenHandle(false, async () => await addFormRef?.current?.submit())}
            onCancel={switchAddOpenHandle(false)}
            mask={{blur: true}}
            okText="Добавить"
            cancelText="Отмена"
            getContainer={popupContainer ? () => popupContainer.current as NonNullable<typeof popupContainer.current> : undefined}
        >
            <ProductsAddForm
                className={classes.productsAddForm}
                classes={classes}
                formRef={addFormRef}
                initialValues={{title: ""}}
                onSubmit={addProductHandle}
                loading={postProductIsLoading}
            />
        </Modal>
        <Card
            className={classNames(propsClassName, classes.card, classes.productsHeader)}
            title={<Title>Товары</Title>}
            variant="borderless"
            extra={<ProductsSearchForm initialValues={{q: queryParams.q || ""}} onSubmit={searchHandle} className={classes.searchForm} classes={classes}/>}
        >
        </Card>
        <Card
            className={classNames(propsClassName, classes.card, classes.productsTable)}
            title={<Title level={2}>Все позиции</Title>}
            variant="borderless"
            extra={<Space className={classes.productsControls}>
                <Button className={classes.refetch} shape="round" icon={<ReloadOutlined />} onClick={async () => {
                    setLoading(true)
                    await refetch()
                    setLoading(false)
                }}/>
                <Button className={classes.add} shape="round" type="primary" icon={<PlusCircleOutlined />} onClick={switchAddOpenHandle(true)}>Добавить</Button>
            </Space>}
        >
            <Loader type="spin" spinning={postProductIsLoading || loading || isLoading || isFetchingNextPage || isFetchingPreviousPage} delay={isLoading || loading ? spinnerShortDelay : spinnerDelay} description="Загрузка">
                <Table<ProductPayload>
                    rowKey="id"
                    columns={columns}
                    dataSource={products}
                    rowSelection={{type: "checkbox"}}
                    showSorterTooltip={{ target: 'sorter-icon' }}
                    locale={{ emptyText: <Empty description="Нет данных"/> }}
                    getPopupContainer={popupContainer ? () => popupContainer.current as NonNullable<typeof popupContainer.current> : undefined}
                    pagination={{
                        placement: ['bottomEnd'],
                        current: currentPage,
                        defaultPageSize: pagination.limit,
                        total,
                        onChange: async (nextPage) => {
                            if (nextPage > currentPage) {
                                await fetchNextPage()
                            } else if (nextPage < currentPage) {
                                await fetchPreviousPage()
                            }
                            return setCurrentPage(nextPage)
                        },
                        showTotal: (total, range) => <Space className={classes.paginationTotal}>
                            <Text type="secondary">{`Показано`}</Text>
                            <Text className={classes.total}>{`${range[0]}-${range[1]}`}</Text>
                            <Text type="secondary">{`из `}</Text>
                            <Text className={classes.total}>{total}</Text>
                        </Space>,
                        showSizeChanger: false,
                        itemRender: (page, _type, el: ReactNode) => {
                            const elem = el as ReactElement
                            return page > 0 && page <= totalPages
                                ? <Link
                                    {...elem.props}
                                    className={classNames(elem.props.className, classes.paginationItemLink)}
                                    to={'?' + queryStringify({...queryParams, skip: (pagination.limit || 0) * (page - 1), })}>
                                    {elem.props.children}
                                </Link>
                                : el
                        },
                    }}
                    classNames={{
                        pagination: {
                            root: classes.pagination,
                            item: classes.paginationItem
                        }
                    }}
                />
            </Loader>
        </Card>
    </>
}
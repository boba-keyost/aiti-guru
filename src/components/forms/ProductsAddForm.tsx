import {AutoComplete, type AutoCompleteProps, Input, InputNumber, Space, Typography} from "antd";
import classNames from "classnames";
import {useContext, useId, useState} from "react";
import {Field} from "react-final-form";
import {useGetProductsCategoriesQuery} from "~/api/productsAPI";
import type {ErrorMessageProps} from "~/components/common/ErrorMessage.props";
import ErrorTooltip from "~/components/common/ErrorTooltip";

import Form from "~/components/common/Form";

import Loader from "~/components/common/Loader";
import type {ProductsAddFormProps, ProductsAddValues} from "~/components/forms/ProductsAddForm.props";
import {AppContext} from "~/context/AppContext";

export default function ProductsAddForm({
    name,
    loading,
    classes: propsClasses,
    initialValues,
    onSubmit,
    ...props
}: ProductsAddFormProps) {
    const id = useId();
    const {data: categories, isLoading: categoriesAreLoading} = useGetProductsCategoriesQuery()
    const [categoriesOptions, setCategoriesOptions] = useState<AutoCompleteProps["options"]>([])
    
    const {popupContainer} = useContext(AppContext);
    
    const categoriesIndex: Record<string, {value: string}> = categories
        ? categories.reduce<Record<string, {value: string}>>(
            (index, category) => {
                index[`${category.name || ''}-${category.slug}`.toLowerCase()] = {value: category.name || category.slug}
                return index
            },
            {}
        )
        : {}
    const searchCategoriesHandle = (text: string) => {
        text = text.trim().toLowerCase()
        if (text === "-") {
            text = ""
        }
        setCategoriesOptions(text.length > 0 ? Object.keys(categoriesIndex).reduce<AutoCompleteProps["options"]>(
            (categories, category) => {
                if (!categories) {
                    categories = []
                }
                if (category.includes(text)) {
                    categories.push(categoriesIndex[category])
                }
                return categories
            },
            []
        ) : [])
    }

    const {Text} = Typography
    
    propsClasses = propsClasses || {}

    return <Form<ProductsAddValues>
        {...props}
        initialValues={{...initialValues}}
        name={name || "product-search-form"}
        classes={{}}
        className={classNames(props.className, propsClasses.productsSearchForm)}
        onSubmit={onSubmit}
    >
        {({submitting, error, submitError, touched}) => {
            const errors: ErrorMessageProps["error"] = [];
            if (touched && error) {
                errors.push(error);
            }
            if (submitError) {
                errors.push(submitError);
            }

            return <Loader type="spin" spinning={loading || categoriesAreLoading || submitting} className={propsClasses.loader}>
                <ErrorTooltip open={touched && errors.length > 0} error={errors}>
                    <Space.Compact vertical className={propsClasses.fields}>
                        <Field<ProductsAddValues["title"]> name="title" type="text" required>
                            {({input, meta: {touched, error}}) =>
                                <Space className={propsClasses.row} vertical>
                                    <label className={propsClasses.label} htmlFor={`${id}-title`}><Text>Наименование</Text></label>
                                    <ErrorTooltip open={touched} error={error}>
                                        <Input  {...input} required placeholder="" id={`${id}-title`} allowClear />
                                    </ErrorTooltip>
                                </Space>}
                        </Field>
                        <Field<ProductsAddValues["sku"]> name="sku" type="text">
                            {({input, meta: {touched, error}}) =>
                                <Space className={propsClasses.row} vertical>
                                    <label className={propsClasses.label} htmlFor={`${id}-sku`}><Text>Артикул</Text></label>
                                    <ErrorTooltip open={touched} error={error}>
                                        <Input  {...input} placeholder="xxx-xxx-xxx-xxx" id={`${id}-sku`} allowClear />
                                    </ErrorTooltip>
                                </Space>}
                        </Field>
                        <Field<ProductsAddValues["category"]> name="category" type="text">
                            {({input, meta: {touched, error}}) =>
                                <Space className={propsClasses.row} vertical>
                                    <label className={propsClasses.label} htmlFor={`${id}-category`}><Text>Категория</Text></label>
                                    <ErrorTooltip open={touched} error={error}>
                                        <AutoComplete
                                            {...input}
                                            placeholder=""
                                            id={`${id}-category`}
                                            options={categoriesOptions}
                                            showSearch={{
                                                onSearch: searchCategoriesHandle,
                                            }}
                                            getPopupContainer={popupContainer ? () => popupContainer.current as NonNullable<typeof popupContainer.current> : undefined}
                                        />
                                    </ErrorTooltip>
                                </Space>}
                        </Field>
                        <Field<ProductsAddValues["price"]> name="price" type="number">
                            {({input, meta: {touched, error}}) =>
                                <Space className={propsClasses.row} vertical>
                                    <label className={propsClasses.label} htmlFor={`${id}-price`}><Text>Цена</Text></label>
                                    <ErrorTooltip open={touched} error={error}>
                                        <InputNumber prefix="₽"  {...input} placeholder="" id={`${id}-price`} />
                                    </ErrorTooltip>
                                </Space>}
                        </Field>
                        <Field<ProductsAddValues["brand"]> name="brand" type="text">
                            {({input, meta: {touched, error}}) =>
                                <Space className={propsClasses.row} vertical>
                                    <label className={propsClasses.label} htmlFor={`${id}-brand`}><Text>Производитель</Text></label>
                                    <ErrorTooltip open={touched} error={error}>
                                        <Input  {...input} placeholder="" id={`${id}-brand`} allowClear />
                                    </ErrorTooltip>
                                </Space>}
                        </Field>
                    </Space.Compact>
                </ErrorTooltip>
            </Loader>
        }}
    </Form>;
}
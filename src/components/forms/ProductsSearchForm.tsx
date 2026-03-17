import {SearchOutlined} from "@ant-design/icons";
import {Button, Input, Space} from "antd";
import classNames from "classnames";
import {useId} from "react";
import {Field} from "react-final-form";
import type {ErrorMessageProps} from "~/components/common/ErrorMessage.props";
import ErrorTooltip from "~/components/common/ErrorTooltip";

import Form from "~/components/common/Form";

import Loader from "~/components/common/Loader";
import type {ProductsSearchFormProps, ProductsSearchValues} from "~/components/forms/ProductsSearchForm.props";

export default function ProductsSearchForm({
    name,
    loading,
    classes: propsClasses,
    initialValues,
    onSubmit,
    ...props
}: ProductsSearchFormProps) {
    const id = useId();

    propsClasses = propsClasses || {}

    return <Form<ProductsSearchValues>
        {...props}
        initialValues={{...initialValues}}
        name={name || "product-search-form"}
        classes={{}}
        className={classNames(props.className, propsClasses.productsSearchForm)}
        onSubmit={onSubmit}
    >
        {({submitting, hasValidationErrors, error, submitError, touched, form}) => {
            const errors: ErrorMessageProps["error"][] = [];
            if (touched && error) {
                errors.push(error);
            }
            if (submitError) {
                errors.push(submitError);
            }

            return <Loader type="spin" spinning={loading || submitting} className={propsClasses.loader}>
                <Field<ProductsSearchValues["q"]> name="q" type="search">
                    {({input, meta: {touched, error}}) => <ErrorTooltip open={touched} error={error}>
                        <Space.Compact>
                            <Button disabled={hasValidationErrors} htmlType="submit" icon={<SearchOutlined />}/>
                            <Input  {...input} placeholder="Найти..." id={`${id}-q`} allowClear onClear={() => {
                                form.reset()
                                onSubmit({q: ""}, form)
                            }}/>
                        </Space.Compact>
                    </ErrorTooltip>}
                </Field>
            </Loader>
        }}
    </Form>;
}
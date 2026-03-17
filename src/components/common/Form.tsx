import {Form as AntdForm} from 'antd';
import classNames from "classnames";
import {FORM_ERROR, type SubmissionErrors as FinalFormSubmissionErrors} from "final-form";
import {useRef, useState} from "react";

import {
    Form as ReactFinalForm,
    type FormProps as ReactFinalFormFormProps,
    type FormRenderProps as ReactFinalFormRenderProps
} from "react-final-form";
import type {FormProps} from "~/components/common/Form.props";

import {useOnMountUnsafe} from "~/hooks";
import {deepEqual} from "~/lib";

import classes from "./Form.module.pcss";

export default function Form<FormValues>({
    children,
    className: propsClassName,
    autoSubmitTime = -1,
    name,
    onSubmit,
    formRef: propsFormRef,
    ...props
}: FormProps<FormValues>) {

    const [autoSubmitTimeLeft, setAutoSubmitTimeLeft] = useState(autoSubmitTime);

    const intervalRef = useRef<ReturnType<typeof setInterval>>();
    const formRef = useRef<ReactFinalFormRenderProps<FormValues>["form"]>();
    const autoSubmitRef = useRef<boolean>();

    const autoSubmit = () => {
        if (!autoSubmitRef.current) {
            autoSubmitRef.current = true;
            setTimeout(async () => {
                if (formRef.current) {
                    await formRef.current.submit();
                    autoSubmitRef.current = false;
                }
            });
        }
    };

    useOnMountUnsafe(
        () => {
            if (autoSubmitTime > 0 && !intervalRef.current) {
                intervalRef.current = setInterval(() => {
                    setAutoSubmitTimeLeft(prev => {
                        if (prev === 1) {
                            clearInterval(intervalRef.current);
                            autoSubmit();
                        }
                        return prev - 1;
                    });
                }, 1000);
            } else if (autoSubmitTime === 0) {
                autoSubmit();
            }
            return () => {
                if (intervalRef.current) {
                    clearInterval(intervalRef.current);
                }
            };
        },
        [autoSubmitTime],
        autoSubmitTime
    );

    if (intervalRef.current && autoSubmitTimeLeft <= 0) {
        clearInterval(intervalRef.current);
    }

    const submitHandle: ReactFinalFormFormProps<FormValues>["onSubmit"] = async (values, form) => {
        try {
            let ret: FinalFormSubmissionErrors | Promise<FinalFormSubmissionErrors> | void;
            if (onSubmit) {
                ret = await onSubmit(values, form);
            }

            return ret;
        } catch (e) {
            return {[FORM_ERROR]: e};
        }
    };

    return <ReactFinalForm<FormValues>
        initialValuesEqual={deepEqual}
        {...props}
        onSubmit={submitHandle}
    >
        {({handleSubmit, form, ...props}: ReactFinalFormRenderProps<FormValues>) => {
            formRef.current = form;
            if (propsFormRef) {
                propsFormRef.current = form
            }

            return  <AntdForm
                name={name}
                onFinish={e => {
                    setAutoSubmitTimeLeft(-1);
                    return handleSubmit(e);
                }}
                className={classNames(
                    propsClassName,
                    classes.form,
                    props.pristine && classes.pristine,
                    props.invalid && classes.invalid,
                    props.hasSubmitErrors && classes.hasSubmitError,
                    props.hasValidationErrors && classes.hasValidationError,
                    props.touched && classes.touched,
                    props.dirty && classes.dirty,
                    props.submitting && classes.submitting,
                    props.validating && classes.validating
                )}>
                {children({
                    form,
                    handleSubmit,
                    ...props,
                    autoSubmitTimeLeft,
                    cancelAutoSubmit: () => {
                        setAutoSubmitTimeLeft(-1);
                    }
                })}
            </AntdForm>;
        }}
    </ReactFinalForm>;
}
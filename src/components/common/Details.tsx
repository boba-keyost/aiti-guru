import classNames from "classnames";
import {Fragment} from "react";
import type {DetailsProps} from "~/components/common/Details.props";
import {capitalize} from "~/lib";

import classes from "./Details.module.pcss";

export default function Details({
    classes: propsClasses,
    className: propsClassName,
    separator = null,
    details
}: DetailsProps) {
    return <dl className={classNames(propsClassName, classes.details, propsClasses && propsClasses.details || false)}>
        {details.map(({field, content, title}, k) => <Fragment key={field}><div className={classNames(classes.row, classes[`row${capitalize(field + "")}`], propsClasses && propsClasses[`row${capitalize(field + "")}`])}>
            {title || field ? <dt>{title || capitalize(field + "")}:</dt>: null}
            <dd>{content}</dd>
        </div>{k < details.length - 1 ? separator: null}</Fragment>)}
    </dl>;
}

import {LogoutOutlined, UserOutlined} from "@ant-design/icons";
import {Avatar, Card, Layout, Menu, Typography} from 'antd'
import classNames from "classnames";
import {type MouseEvent, useContext} from "react";
import {useDispatch, useSelector} from "react-redux";
import {usePostAuthLogoutMutation} from "~/api/authAPI";

import Logo from "~/assets/logo-opt.svg?react"
import Link from "~/components/common/Link";
import {URL_LOGOUT} from "~/constants/URL";
import {AppContext} from "~/context/AppContext";
import {localClear, sessionClear} from "~/reducers/auth";
import {logout} from "~/reducers/user";
import {getCurrentUserSelector} from "~/selectors";

import classes from './Header.module.pcss'
import type {HeaderProps} from './Header.props'

export default function Header({
    className: propsClassName,
    children
}: HeaderProps) {
    const currentUser = useSelector(getCurrentUserSelector)
    const [postAuthLogoutMutation] = usePostAuthLogoutMutation()
    const dispatch = useDispatch();
    const {popupContainer} = useContext(AppContext);
    
    const logoutHandle = async (e: MouseEvent) => {
        e.preventDefault();
        await dispatch(sessionClear())
        await dispatch(localClear())
        await dispatch(logout())
        await postAuthLogoutMutation()
    }
    
    const {Meta} = Card;
    const {Text} = Typography;
    
    return <Layout.Header className={classNames(propsClassName, classes.header)}>
        <Link to="/" className={classes.logo}><Logo /><Text className={classes.title}>Aiti Guru test</Text> </Link>
        
        {children}
        {currentUser ? <Menu
            className={classes.menu}
            mode="horizontal"
            items={[{
                key: "avatar",
                label: <Card size="small" variant="borderless" type="inner"><Meta
                    title={currentUser.firstName + ' ' + currentUser.lastName}
                    avatar={<Avatar src={currentUser.image} alt={currentUser.firstName.substring(0, 2)} icon={<UserOutlined />} shape="circle"/>}
                    description={currentUser.username}
                /></Card>,
                children: [{
                    key: "logout",
                    label: <Link to={URL_LOGOUT} key="logout" onClick={logoutHandle}><LogoutOutlined /> Выйти</Link>,
                }],
            }]}
            getPopupContainer={popupContainer ? () => popupContainer.current as NonNullable<typeof popupContainer.current> : undefined}
        /> : null}
    </Layout.Header>
}
import {type FC, type ReactNode} from 'react'
import { SidebarGroupProvider } from './SidebarGroupContext'
import {useLocation} from "react-router"

type Props = {
    children: ReactNode
    id: string
    className: string
}

const SidebarGroup: FC<Props> = ({children, id, className}) => {
    const location = useLocation()

    const isActiveGroup: boolean =
        // @ts-ignore
        children[1]?.props?.children.some((child) => child.props.to === location.pathname)

    return (
        <li className={className}>
            <SidebarGroupProvider groupId={id} isActiveGroup={isActiveGroup}>
                {children}
            </SidebarGroupProvider>
        </li>
    );
};

export default SidebarGroup;
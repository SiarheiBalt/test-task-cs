import {type FC, type ComponentType} from 'react'
import {useLocation, useNavigate} from 'react-router'
import {Sidebar} from '../sidebar'
import {styles} from '../../examples/RouterSidebar/styles'

type RouterMenuItemProps = {
    label: string
    to: string
    Icon?:
        ComponentType<{size: number | undefined,  className: string | undefined}> | undefined
}

const RouterMenuItem: FC<RouterMenuItemProps> = ({to, Icon, label}) => {
    const location = useLocation()
    const navigate = useNavigate()

    const isGroupedItem = !!Icon

    return (
        <Sidebar.Item
            isActive={location.pathname === to}
            onSelect={() => navigate(to)}
            className={isGroupedItem ? styles.item : styles.groupedItem}
            icon={isGroupedItem && <Icon size={24} className={styles.itemIcon}/>}
            itemWrapperClassName={styles.itemWrapperClassName}
            tooltipClassName={isGroupedItem ? styles.tooltip : undefined}
        >
            {label}
        </Sidebar.Item>
    );
};

export default RouterMenuItem;
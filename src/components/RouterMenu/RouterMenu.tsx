import {type FC, type ReactNode} from 'react'
import {Sidebar} from '../sidebar'
import {styles} from '../../examples/RouterSidebar/styles'


type RouterMenuProps = {
    children: ReactNode
}

const RouterMenu: FC<RouterMenuProps> = ({children}) => {
    return (
        <Sidebar className={styles.sidebar}>
            {children}
        </Sidebar>
    );
};

export default RouterMenu;
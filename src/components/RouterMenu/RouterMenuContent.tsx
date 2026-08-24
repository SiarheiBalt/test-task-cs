import {type ReactNode, type FC} from 'react'
import {Sidebar} from '../sidebar'
import {styles} from '../../examples/RouterSidebar/styles'

type RouterMenuContentProps = {
    children: ReactNode
}

const RouterMenuContent: FC<RouterMenuContentProps> = ({children}) => {
    return (
        <Sidebar.Content className={styles.content}>
            {children}
        </Sidebar.Content>
    );
};

export default RouterMenuContent;
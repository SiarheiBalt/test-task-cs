import {type ReactNode, type FC} from 'react'
import {Sidebar} from '../sidebar'
import {styles} from '../RouterMenu/styles'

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
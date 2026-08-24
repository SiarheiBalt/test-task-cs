import {useId, type FC, type ReactNode} from 'react'
import {Sidebar} from '../sidebar'
import {styles} from '../../examples/RouterSidebar/styles'

type RouterMenuGroupType = {
    children: ReactNode
}

const RouterMenuGroup: FC<RouterMenuGroupType> = ({children}) => {
    const id = useId()
    
    return (
        <Sidebar.Group 
            className={styles.group}
            id={id}
        >
            {children}
        </Sidebar.Group>
    );
};

export default RouterMenuGroup;
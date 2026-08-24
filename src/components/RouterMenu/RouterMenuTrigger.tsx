import {type FC, type ComponentType} from 'react'
import {Sidebar} from '../sidebar'
import {styles} from '../../examples/RouterSidebar/styles'

type RouterMenuTriggerProps = {
    label: string
    Icon: ComponentType<{}>
}

const RouterMenuTrigger: FC<RouterMenuTriggerProps> = ({Icon, label}) => {
    
    return (
        <Sidebar.Trigger
            className={styles.trigger}
            icon={<Icon/>}
        >
            {label}
        </Sidebar.Trigger>
    );
};

export default RouterMenuTrigger;
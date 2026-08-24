import {Sidebar} from '../sidebar'
import {styles} from '../../examples/RouterSidebar/styles'
import {PanelLeftClose, PanelLeftOpen} from 'lucide-react'

const RouterMenuToggle = () => {
    return (
        <Sidebar.Toggle
            className={styles.toggle}
        >
            {((collapsed) =>
                collapsed ? <PanelLeftOpen /> : <PanelLeftClose />)}
        </Sidebar.Toggle>
    );
};

export default RouterMenuToggle;
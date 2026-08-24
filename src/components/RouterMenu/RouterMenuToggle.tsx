import {Sidebar} from '../sidebar'
import {styles} from '../RouterMenu/styles'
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
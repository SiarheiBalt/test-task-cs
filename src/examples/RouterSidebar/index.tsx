import {RouterMenu} from "../../components/RouterMenu"
import {
    Package,
    ShoppingCart,
    Truck,
    Settings,
    Smile
} from 'lucide-react'
import {routes} from "../../routes";


const RouterSidebar = () => {

    return (
        <RouterMenu>
            <RouterMenu.Item label="Dashboard" to={routes.dashboard} Icon={Smile} />
            <RouterMenu.Item label="Package" to={routes.package} Icon={Package} />
            <RouterMenu.Group>
                <RouterMenu.Trigger label="Inventory" Icon={Truck} />
                <RouterMenu.Content>
                    <RouterMenu.Item label="Products" to={routes.products} />
                    <RouterMenu.Item label="Orders" to={routes.orders} />
                    <RouterMenu.Item label="Suppliers" to={routes.suppliers} />
                </RouterMenu.Content>
            </RouterMenu.Group>

            <RouterMenu.Group>
                <RouterMenu.Trigger Icon={ShoppingCart} label="Clients" />
                <RouterMenu.Content>
                    <RouterMenu.Item label="List" to={routes.list} />
                    <RouterMenu.Item label="Review" to={routes.review} />
                    <RouterMenu.Item label="Notifications" to={routes.notifications} />
                </RouterMenu.Content>
            </RouterMenu.Group>

            <RouterMenu.Item label="Settings" to={routes.settings} Icon={Settings}/>
            <RouterMenu.Toggle />
        </RouterMenu>
    );
};

export default RouterSidebar;
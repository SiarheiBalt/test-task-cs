import RouterMenuRoot from "./RouterMenu"
import RouterMenuContent from "./RouterMenuContent"
import RouterMenuGroup from "./RouterMenuGroup"
import RouterMenuItem from "./RouterMenuItem"
import RouterMenuTrigger from "./RouterMenuTrigger"
import RouterMenuToggle from "./RouterMenuToggle"

export type { SidebarClassNameProps } from './../sidebar/types'

type RouterMenuComponentType = typeof RouterMenuRoot & {
    Item: typeof RouterMenuItem
    Group: typeof RouterMenuGroup
    Trigger: typeof RouterMenuTrigger
    Content: typeof RouterMenuContent
    Toggle: typeof RouterMenuToggle
};

export const RouterMenu = RouterMenuRoot as RouterMenuComponentType

RouterMenu.Item = RouterMenuItem
RouterMenu.Group = RouterMenuGroup
RouterMenu.Trigger = RouterMenuTrigger
RouterMenu.Content = RouterMenuContent
RouterMenu.Toggle = RouterMenuToggle




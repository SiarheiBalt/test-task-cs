import {createContext, useContext, type ReactNode, type FC} from 'react'

type Props = {
    groupId: string
    isActiveGroup: boolean
    children: ReactNode
}

type State = {
    groupId: string,
    isActiveGroup: boolean
}

const SidebarGroupContext =
    createContext<State>(
        {groupId: "", isActiveGroup: false}
    )

// useSidebarGroup must be used within SidebarGroup
export const useSidebarGroup = () => {
    return  useContext(SidebarGroupContext);
};

export const SidebarGroupProvider: FC<Props> = ({groupId, children, isActiveGroup}) => {
    return (
        <SidebarGroupContext.Provider value={{
            groupId,
            isActiveGroup
        }}>
            {children}
        </SidebarGroupContext.Provider>
    );
};
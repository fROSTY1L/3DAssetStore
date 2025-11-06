import { clientRoutes } from "../../../app/routes/clientRoutes";

export const menuItems =  clientRoutes.map((route) => ({
    key: route.path,
    icon: route.icon,
    label: route.menuTitle
}))
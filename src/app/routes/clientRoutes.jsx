import { HomeOutlined, ProfileOutlined, ShopOutlined } from "@ant-design/icons";
import HomePage from "../../pages/HomePage/HomePage";
import CartPage from "../../pages/CartPage/CartPage";
import ProfilePage from "../../pages/ProfilePage/ProfilePage";

/**
 * TODO: Добавить дочерние элементы
 * после их написания
 */
export const clientRoutes = [
    {
        path: "/",
        menuTitle: "Home",
        icon: <HomeOutlined />,
        children: [
            { index: true, element: <HomePage /> }
        ]
    },
    {
        path: "/cart",
        menuTitle: "Cart",
        icon: <ShopOutlined />,
        children: [
            { index: true, element: <CartPage />}
        ],
    },
    {
        path: "/profile",
        menuTitle: "Profile",
        children: [{ index: true, element: <ProfilePage />}],
        icon: <ProfileOutlined />
    },
]
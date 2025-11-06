import { Menu } from 'antd'
import { menuItems } from '../utils'
import { useLocation, useNavigate } from 'react-router'

const NavMenu = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const items = menuItems;

    const handleMenuClick = (item) => {
        navigate(item.key)
    };

  return (
    <Menu 
        items={items}
        selectedKeys={[location.pathname]}
        onClick={handleMenuClick}
        />
  )
}

export default NavMenu

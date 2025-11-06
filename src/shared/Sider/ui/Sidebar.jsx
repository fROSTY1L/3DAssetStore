import { Layout } from 'antd'
import NavMenu from './NavMenu';

const Sidebar = () => {
    const { Sider } = Layout;
  return (
    <Sider collapsed>
      <NavMenu/>
    </Sider>
  )
}

export default Sidebar

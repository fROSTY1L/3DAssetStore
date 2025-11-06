import { Layout } from 'antd'
import { Outlet } from 'react-router'
import AppHeader from '../../shared/Header';
import Sidebar from '../../shared/Sider';


const MainLayout = () => {
  const { Content } = Layout;
  return (
    <Layout 
      hasSider
      style={{ 
        minWidth: '100wv', 
        minHeight: '100vw' 
        }}>
        <Sidebar />
        <Layout >
          <AppHeader />
          <Content style={{ padding: "0 48px", background: "#E5E5E5" }}>
              <Outlet />
          </Content>
        </Layout>
    </Layout>
  )
}

export default MainLayout;
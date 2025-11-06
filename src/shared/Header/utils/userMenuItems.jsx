import { 
  UserOutlined, 
  DownloadOutlined,
  HeartOutlined,
  CrownOutlined 
} from "@ant-design/icons";
export const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Профиль',
    },
    {
      key: 'purchases',
      icon: <DownloadOutlined />,
      label: 'Мои покупки',
    },
    {
      key: 'wishlist',
      icon: <HeartOutlined />,
      label: 'Избранное',
    },
    {
      type: 'divider',
    },
    {
      key: 'upgrade',
      icon: <CrownOutlined />,
      label: 'Pro аккаунт',
    },
  ];
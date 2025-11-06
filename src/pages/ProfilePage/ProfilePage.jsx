import { Card, Row, Col, Avatar, Typography, Button, Space, Divider } from 'antd';
import { UserOutlined, EditOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const ProfilePage = () => {
  // Пример данных пользователя (в реальном приложении получаем из состояния или API)
  const userData = {
    name: 'Иван Иванов',
    email: 'ivan.ivanov@example.com',
    phone: '+7 (999) 123-45-67',
    id: '@ivanov123',
    role: 'Технический отдел',
    joinDate: '2023-01-15',
    avatar: null, // URL аватара или null для использования иконки
  };

  return (
    <div style={{ padding: '24px 0' }}>
      <Card>
        <Row gutter={[32, 32]} align="middle">
          {/* Аватар и основная информация */}
          <Col xs={24} md={8}>
            <div style={{ textAlign: 'center' }}>
              <Avatar
                size={120}
                icon={<UserOutlined />}
                src={userData.avatar}
                style={{ marginBottom: 16 }}
              />
              <Title level={3} style={{ margin: 0 }}>
                {userData.name}
              </Title>
              <Text type="secondary">{userData.id}</Text>
            </div>
          </Col>

          {/* Детальная информация */}
          <Col xs={24} md={16}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <Title level={4}>Контактная информация</Title>
                <Space direction="vertical" size="small">
                  <div>
                    <MailOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                    <Text>{userData.email}</Text>
                  </div>
                  <div>
                    <PhoneOutlined style={{ marginRight: 8, color: '#52c41a' }} />
                    <Text>{userData.phone}</Text>
                  </div>
                </Space>
              </div>

              <Divider />

              <div>
                <Title level={4}>Информация</Title>
                <Space direction="vertical" size="small">
                  <div>
                    <Text strong>Роль: </Text>
                    <Text>{userData.role}</Text>
                  </div>
                  <div>
                    <Text strong>Дата регистрации: </Text>
                    <Text>{new Date(userData.joinDate).toLocaleDateString('ru-RU')}</Text>
                  </div>
                </Space>
              </div>

              <Button type="primary" icon={<EditOutlined />}>
                Редактировать профиль
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default ProfilePage;
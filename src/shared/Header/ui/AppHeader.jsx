import { Avatar, Button, Flex, Input, Layout } from 'antd'
import Title from 'antd/es/typography/Title'
import React from 'react'
import DateTab from './DateTab'
import { BellOutlined, UserOutlined } from '@ant-design/icons'

const AppHeader = () => {
  const { Header } = Layout;
  const { Search } = Input;
  return (
    <Header style={{ display: "flex", justifyContent: "space-between", alignItems: "center"}}>
      <Title level={2} style={{ color: "#3E435D"}}>AssetStore</Title>
      <div style={{ 
        width: "80%",
        display: "flex", 
        justifyContent: "end", 
        alignItems: "center",
        gap: "8px"
        }}>
        <Search placeholder='Search' style={{ width: "30%"}}/>
        <Button icon={<BellOutlined />}/>
        <Avatar icon={<UserOutlined />}/>
      </div>
    </Header>
  )
}

export default AppHeader

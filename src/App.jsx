import { useRoutes } from "react-router-dom"
import { routes } from "./app/routes"
import { ConfigProvider } from "antd"

function App() {
  const routing = useRoutes(routes)
  return (
    <ConfigProvider
      theme={{
        colorPrimary: "#4182F9",
        components: {
          Layout: {
            siderBg: "#FFFFFF",
            headerBg: "#E5E5E5"
          }
        }
        
      }}
    >
      {routing}
    </ConfigProvider>
  )
  
  
}

export default App

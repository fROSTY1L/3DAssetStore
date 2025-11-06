import MainLayout from "../layout/MainLayout"
import { clientRoutes } from "./clientRoutes"

export const routes = [
    {
        path: "/",
        element: <MainLayout />,
        children: [
          ...clientRoutes,
          { path: '*', element: <div>Error 404</div>}
        ]
    }
]
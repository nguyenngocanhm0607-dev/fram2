import { useRoutes } from 'react-router-dom'
import Home from './pages/Home'
import ClientLayout from './layouts/ClientLayout'
import AdminLayout from './layouts/AdminLayout'
import Finance from './pages/admin/Finance'
import FinanceAdd from './pages/admin/FinanceAdd'
function App() {
  const router = useRoutes([
    {
      path: '/', Component: ClientLayout, children: [
        { path: '', Component: Home }
      ]
    },
    {
      path: '/admin', element: <AdminLayout />, children: [
        { path: 'finance', Component: Finance },
        { path: 'finance/add', Component: FinanceAdd }
      ]
    }

  ])
  return router
}

export default App

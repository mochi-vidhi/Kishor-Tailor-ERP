import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '../components/layout/layout'
import Dashboard from '../pages/Dashboard'
import Customers from '../pages/Customers'
import Orders from '../pages/Orders'
import Employees from '../pages/Employees'


function AppRoutes() {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/customers" element={<Customers />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/employees" element={<Employees />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    )
}

export default AppRoutes
import { Nav } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Sidebar() {
    return (
        <div className="bg-dark text-white p-3 vh-100" style={{ width: '220px' }}>
            <h5>Kishor Tailor ERP</h5>
            <Nav className="flex-column mt-4">
                <Link className="nav-link text-white" to="/">Dashboard</Link>
                <Link className="nav-link text-white" to="/customers">Customers</Link>
                <Link className="nav-link text-white" to="/orders">Orders</Link>
                <Link className="nav-link text-white" to="/employees">Employees</Link>
            </Nav>
        </div>
    )
}

export default Sidebar
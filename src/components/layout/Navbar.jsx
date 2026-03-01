import { Navbar, Container } from 'react-bootstrap'

function TopNavbar() {
    return (
        <Navbar bg="light" expand="lg">
            <Container fluid>
                <Navbar.Brand>Dashboard</Navbar.Brand>
            </Container>
        </Navbar>
    )
}

export default TopNavbar
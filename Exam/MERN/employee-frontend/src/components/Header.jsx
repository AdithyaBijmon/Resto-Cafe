import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar'
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <>
            <Navbar className="bg-black ">
                <Container>
                    <Navbar.Brand className='text-white'>
                       <i className="fa-solid fa-user-secret me-3"></i>
                       <Link to={'/'} className='text-decoration-none text-white'> Employee Management</Link>
                    </Navbar.Brand>
                </Container>
            </Navbar>

        </>
    )
}

export default Header
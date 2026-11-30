import { Link } from 'react-router-dom';

export default function Navbar() {
    return (

        <nav className='flex justify-center gap-6'>
                <Link to="/">Home</Link>
                <Link to="/games">Games</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
                <Link to="/profilepage">Profile</Link>
        </nav>

    );
}

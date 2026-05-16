import { Link, Outlet } from 'react-router-dom'; // Optional: Use for internal routing


const Navbar = () => {
  return (
    <nav className='navbar' >
      <ul className='navbar-links'>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/1">Page 1</Link></li>
        <li><Link to="/2">Page 2</Link></li>
        <li><Link to="/3">Contact</Link></li>
      </ul>
    </nav>
  );
};



function MainLayout(){
    return (
        <div>
            <Navbar></Navbar>
            <Outlet />
        </div>
    )
}

export default MainLayout;

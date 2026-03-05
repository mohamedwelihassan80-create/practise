import './Navbar.css'

function Navbar() {
  return (
    <nav className='navbar'>
    <h1 className='logo'>Casri Collection</h1>

    <div className='nav-links'>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/">Home</a>
    
    </div>
    </nav>
  );
}


export default Navbar;
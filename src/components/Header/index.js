import {Component} from 'react'
import {Link} from 'react-router-dom'
import './index.css'

class Header extends Component {
  state = {menuOpen: false}

  toggleMenu = () => {
    this.setState(prev => ({menuOpen: !prev.menuOpen}))
  }

  render() {
    const {menuOpen} = this.state
    const currentPath = window.location.pathname

    return (
      <header className="header-wrapper" data-testid="header">
        <div className="header-container">
          {/* LOGO */}
          <Link to="/" className="header-logo">
            GitHub Profile Visualizer
          </Link>

          {/* Desktop Menu */}
          <ul className="nav-links-desktop">
            <li>
              <Link
                to="/"
                className={currentPath === '/' ? 'nav-item active' : 'nav-item'}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/repositories"
                className={
                  currentPath === '/repositories'
                    ? 'nav-item active'
                    : 'nav-item'
                }
              >
                Repositories
              </Link>
            </li>

            <li>
              <Link
                to="/analysis"
                className={
                  currentPath === '/analysis' ? 'nav-item active' : 'nav-item'
                }
              >
                Analysis
              </Link>
            </li>
          </ul>

          {/* Hamburger */}
          <button className="hamburger-btn" onClick={this.toggleMenu}>
            <img
              src="https://res.cloudinary.com/ddsn9feta/image/upload/v1718691523/menu_l33xs7.png"
              alt="menu"
              className="menu-icon"
            />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <ul className="nav-links-mobile">
            <li>
              <Link
                to="/"
                className={currentPath === '/' ? 'nav-item active' : 'nav-item'}
                onClick={this.toggleMenu}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/repositories"
                className={
                  currentPath === '/repositories'
                    ? 'nav-item active'
                    : 'nav-item'
                }
                onClick={this.toggleMenu}
              >
                Repositories
              </Link>
            </li>

            <li>
              <Link
                to="/analysis"
                className={
                  currentPath === '/analysis' ? 'nav-item active' : 'nav-item'
                }
                onClick={this.toggleMenu}
              >
                Analysis
              </Link>
            </li>
          </ul>
        )}
      </header>
    )
  }
}

export default Header

import React from 'react';
import { NavLink } from 'react-router-dom';
const Menu = () => {
    return (
          <nav
            className="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary vh-100"
          >
            <div
              className="offcanvas-md offcanvas-end bg-body-tertiary"
              id="sidebarMenu"
              tabIndex={-1}
            >
              <div className="offcanvas-body d-md-flex flex-column p-0 pt-lg-3 overflow-y-auto">
                <ul className="nav flex-column">
                  <li className="nav-item">
                    <NavLink to="/users" className="nav-link">
                      Users
                    </NavLink>
                  </li>
                </ul>
                <ul className="nav flex-column">
                  <li className="nav-item">
                    <NavLink to="/products" className="nav-link">
                      Products
                    </NavLink>
                  </li>
                </ul>
                <ul className="nav flex-column">
                  <li className="nav-item">
                    <NavLink to="/orders" className="nav-link">
                      Orders
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
    )
}

export default Menu;
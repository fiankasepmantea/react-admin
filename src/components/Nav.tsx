import { Link, useNavigate } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";
import axios from "axios";

const Nav = () => {
  const user = useAppSelector(state => state.user.user);
  const navigate = useNavigate();

  const logout = async () => {
    await axios.post("/logout");
    navigate("/login");
  };

  return (
    <header className="navbar sticky-top bg-dark flex-md-nowrap p-0 shadow">
      <a className="navbar-brand col-md-3 col-lg-2 me-0 px-3 fs-6 text-white">
        Company name
      </a>

      <ul className="navbar-nav flex-row d-none d-md-flex ms-auto px-3">
        <li className="nav-item text-nowrap me-3">
          <Link to="/profile" className="nav-link text-white">
            {user?.first_name} {user?.last_name}
          </Link>
        </li>

        <li className="nav-item">
          <button
            onClick={logout}
            className="btn btn-link nav-link text-white p-0"
          >
            Sign out
          </button>
        </li>
      </ul>
    </header>
  );
};

export default Nav;

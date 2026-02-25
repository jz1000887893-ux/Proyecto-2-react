    import { Link } from "react-router-dom";

    const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
        <div className="container">

            {/* Logo / Marca */}
            <Link className="navbar-brand fw-bold" to="/">
            MiSitio
            </Link>

            {/* Botón responsive */}
            <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
            >
            <span className="navbar-toggler-icon"></span>
            </button>

            {/* Menú */}
            <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav ms-auto text-center">

                <li className="nav-item">
                <Link className="nav-link" to="/">Inicio</Link>
                </li>

                <li className="nav-item">
                <Link className="nav-link" to="/caracteristicas">Características</Link>
                </li>

                <li className="nav-item">
                <Link className="nav-link" to="/historia">Historia</Link>
                </li>

 

                <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                <Link className="nav-link" to="/Sebas">
                    Sebas
                </Link>
                </li>

            </ul>
            </div>

        </div>
        </nav>
    );
    };

export default Navbar;

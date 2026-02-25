    const Pie = () => {
    return (
        <footer className="bg-dark text-white pt-5 pb-3 mt-5">
        <div className="container">

            {/* Sección superior */}
            <div className="row text-center text-md-start">

            {/* Información */}
            <div className="col-md-4 mb-4">
                <h5 className="fw-bold">Proyecto React</h5>
                <p>
                Este sitio fue desarrollado usando React, Vite y Bootstrap para
                crear una experiencia rápida, moderna y adaptable a cualquier dispositivo.
                </p>
            </div>

            {/* Navegación */}
            <div className="col-md-4 mb-4">
                <h5 className="fw-bold">Navegación</h5>
                <ul className="list-unstyled">
                <li><a href="/" className="text-white text-decoration-none">Inicio</a></li>
                <li><a href="/caracteristicas" className="text-white text-decoration-none">Características</a></li>
                <li><a href="/historia" className="text-white text-decoration-none">Historia</a></li>
                <li><a href="/contacto" className="text-white text-decoration-none">Contacto</a></li>
                </ul>
            </div>

            {/* Contacto */}
            <div className="col-md-4 mb-4">
                <h5 className="fw-bold">Contacto</h5>
                <p className="mb-1">📧 correo@ejemplo.com</p>
                <p className="mb-1">📞 +57 300 000 0000</p>
                <p>📍 Colombia</p>
            </div>

            </div>

            {/* Línea divisoria */}
            <hr className="border-light" />

            {/* Pie inferior */}
            <div className="text-center">
            <small>© 2026 - Proyecto React | Diseñado con Bootstrap</small>
            </div>

        </div>
        </footer>
    );
    };

export default Pie;

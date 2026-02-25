    const Encabezado = () => {
    return (
        <header className="bg-dark text-white py-5">

        <div className="container text-center">
            
            <h1 className="display-4 fw-bold">Mi sitio con React y Vite</h1>
            
            <p className="lead mt-3">
            Bienvenido a mi aplicación web creada con React + Vite y estilizada con Bootstrap.
            </p>

            <div className="mt-4">
            <button className="btn btn-light btn-lg me-3">
                Empezar
            </button>
            <button className="btn btn-outline-light btn-lg">
                Saber más
            </button>
            </div>

        </div>

        {/* Sección adicional */}

        </header>
    );
    };

export default Encabezado;

    const Caracteristicas = () => {
    return (
        <section className="py-5 bg-light">
        <div className="container">

            {/* Título */}
            <div className="text-center mb-5">
            <h2 className="fw-bold">Características del Proyecto</h2>
            <p className="text-muted">
                Este proyecto está diseñado con tecnologías modernas para ofrecer
                rendimiento, escalabilidad y una excelente experiencia de usuario.
            </p>
            </div>

            {/* Tarjetas */}
            <div className="row text-center">

            <div className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                    <h5 className="card-title">⚡ Alto Rendimiento</h5>
                    <p className="card-text">
                    Gracias a Vite, la aplicación carga rápidamente y permite un
                    desarrollo más eficiente.
                    </p>
                </div>
                </div>
            </div>

            <div className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                    <h5 className="card-title">⚛️ Componentes Reutilizables</h5>
                    <p className="card-text">
                    React permite crear componentes modulares que facilitan el
                    mantenimiento y escalabilidad del sistema.
                    </p>
                </div>
                </div>
            </div>

            <div className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                    <h5 className="card-title">📱 Diseño Responsive</h5>
                    <p className="card-text">
                    Bootstrap asegura que la interfaz se adapte perfectamente a
                    móviles, tablets y computadoras.
                    </p>
                </div>
                </div>
            </div>

            </div>

        </div>
        </section>
    );
    };

export default Caracteristicas;

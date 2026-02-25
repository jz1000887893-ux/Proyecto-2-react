    const Historia = () => {
    return (
        <section className="py-5">
        <div className="container">

            {/* Encabezado */}
            <div className="text-center mb-5">
            <h2 className="fw-bold">Historia del Proyecto</h2>
            <p className="text-muted">
                Conoce cómo surgió la idea y el proceso de desarrollo de esta aplicación.
            </p>
            </div>

            {/* Línea de tiempo */}
            <div className="row">

            <div className="col-md-6 mb-4">
                <div className="p-4 border rounded shadow-sm h-100">
                <h5>🚀 Inicio</h5>
                <p>
                    El proyecto comenzó como una iniciativa para aprender y aplicar
                    tecnologías modernas de desarrollo web como React y Vite.
                </p>
                </div>
            </div>

            <div className="col-md-6 mb-4">
                <div className="p-4 border rounded shadow-sm h-100">
                <h5>🛠 Desarrollo</h5>
                <p>
                    Durante la fase de desarrollo se implementaron componentes
                    reutilizables, rutas dinámicas y estilos responsive con Bootstrap.
                </p>
                </div>
            </div>

            <div className="col-md-6 mb-4">
                <div className="p-4 border rounded shadow-sm h-100">
                <h5>🎯 Objetivo</h5>
                <p>
                    El propósito principal es demostrar buenas prácticas en la
                    construcción de interfaces modernas y escalables.
                </p>
                </div>
            </div>

            <div className="col-md-6 mb-4">
                <div className="p-4 border rounded shadow-sm h-100">
                <h5>🌟 Futuro</h5>
                <p>
                    Se planea seguir mejorando el proyecto agregando nuevas funciones,
                    optimizaciones y una experiencia de usuario más interactiva.
                </p>
                </div>
            </div>

            </div>

        </div>
        </section>
    );
    };

export default Historia;

    const Inicio = () => {
    return (
        <main>

        {/* Sección características rápidas */}
        <section className="py-5">
            <div className="container">
            <div className="row text-center">

                <div className="col-md-4 mb-4">
                <div className="p-4 border rounded shadow-sm h-100">
                    <h4>🏃‍♀️‍➡️ Rápido</h4>
                    <p>Optimizado para carga instantánea y navegación fluida.</p>
                </div>
                </div>

                <div className="col-md-4 mb-4">
                <div className="p-4 border rounded shadow-sm h-100">
                    <h4>😎 Adaptable</h4>
                    <p>Diseño responsive que se ajusta a cualquier pantalla.</p>
                </div>
                </div>

                <div className="col-md-4 mb-4">
                <div className="p-4 border rounded shadow-sm h-100">
                    <h4>😏 Modular</h4>
                    <p>Componentes reutilizables que facilitan el mantenimiento.</p>
                </div>
                </div>

            </div>
            </div>
        </section>

        {/* Sección información */}
        <section className="bg-light py-5">
            <div className="container text-center">
            <h2 className="fw-bold mb-3">¿Por qué este proyecto?</h2>
            <p className="text-muted">
                Este sitio fue desarrollado como práctica para aplicar buenas
                prácticas de desarrollo frontend moderno, combinando estructura,
                diseño y funcionalidad en una sola aplicación.
            </p>
            </div>
        </section>

        </main>
    );
    };

export default Inicio;

const MenuSkeleton = () => {
    return (
        <>
            {[1, 2, 3].map((card) => (
                <section key={card} className="card border-0 shadow-sm mb-4" aria-hidden="true">
                    <div className="card-body placeholder-glow text-body-tertiary">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="placeholder col-6 col-md-3 rounded"></span>
                            <span className="placeholder rounded-circle btn-circle"></span>
                        </div>

                        {[1, 2, 3].map((row) => (
                            <div key={row} className="row g-2 align-items-center mt-0 pt-2 pb-3">
                                <div className="col-12 col-md">
                                    <div className="row gx-2 gy-3">
                                        {[1, 2, 3, 4, 5].map((field) => (
                                            <div key={field} className="col-12 col-lg">
                                                <span className="placeholder w-100 rounded skeleton-field"></span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="col-12 col-md-auto d-flex flex-md-column flex-lg-row column-gap-2 row-gap-3 align-self-start align-self-lg-center">
                                    {[1, 2, 3].map((button) => (
                                        <span key={button} className="placeholder rounded flex-fill skeleton-button"></span>
                                    ))}
                                </div>
                            </div>
                        ))}

                    </div>
                </section>
            ))}
        </>
    );
};

export default MenuSkeleton;
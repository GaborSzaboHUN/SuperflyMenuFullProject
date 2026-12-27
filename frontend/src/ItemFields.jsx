import React from "react";

const ItemFields = ({ idPrefix, values, readOnly, handleTextChange, handlePriceChange }) => {
    return (
        <>
            <div className="col-12 col-lg col-xl-2">
                <div className="field">
                    <label
                        htmlFor={`${idPrefix}-name-hu`}
                        className="form-label mb-0"
                    >
                        Név (HU)
                    </label>
                    <input
                        id={`${idPrefix}-name-hu`}
                        type="text"
                        value={values.name.hu}
                        readOnly={readOnly}
                        className="form-control"
                        placeholder="pl. Szendvics"
                        onChange={(e) => handleTextChange(e, 'name', 'hu')}
                    />
                </div>
            </div>
            <div className="col-12 col-lg col-xl-2">
                <div className="field">
                    <label
                        htmlFor={`${idPrefix}-name-en`}
                        className="form-label mb-0"
                    >
                        Név (EN)
                    </label>
                    <input
                        id={`${idPrefix}-name-en`}
                        type="text"
                        value={values.name.en}
                        readOnly={readOnly}
                        className="form-control"
                        placeholder="e.g. Sandwich"
                        onChange={(e) => handleTextChange(e, 'name', 'en')}
                    />
                </div>
            </div>
            <div className="col-12 col-lg">
                <div className="field">
                    <label
                        htmlFor={`${idPrefix}-varieties-hu`}
                        className="form-label mb-0"
                    >
                        Variációk (HU)
                    </label>
                    <textarea
                        id={`${idPrefix}-varieties-hu`}
                        value={values.varieties.hu}
                        rows={1}
                        readOnly={readOnly}
                        className="form-control"
                        placeholder="pl. Kicsi, Közepes, Nagy"
                        onChange={(e) => handleTextChange(e, 'varieties', 'hu')}
                    />
                </div>
            </div>
            <div className="col-12 col-lg">
                <div className="field">
                    <label
                        htmlFor={`${idPrefix}-varieties-en`}
                        className="form-label mb-0"
                    >
                        Variációk (EN)
                    </label>
                    <textarea
                        id={`${idPrefix}-varieties-en`}
                        value={values.varieties.en}
                        rows={1}
                        readOnly={readOnly}
                        className="form-control"
                        placeholder="e.g. Small, Medium, Large"
                        onChange={(e) => handleTextChange(e, 'varieties', 'en')}
                    />
                </div>
            </div>
            <div className="col-12 col-lg-2 col-xl-1">
                <div className="field">
                    <label
                        htmlFor={`${idPrefix}-price`}
                        className="form-label mb-0"
                    >
                        Ár
                    </label>
                    <input
                        id={`${idPrefix}-price`}
                        type="number"
                        value={values.price}
                        readOnly={readOnly}
                        className="form-control"
                        placeholder="pl. 1200"
                        onChange={handlePriceChange}
                    />
                </div>
            </div>
        </>
    );

}

export default ItemFields;

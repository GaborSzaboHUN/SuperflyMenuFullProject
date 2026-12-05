import React from "react";

const ItemFields = ({ idPrefix, values, readOnly, handleTextChange, handlePriceChange }) => {
    return (
        <>
            <label htmlFor={`${idPrefix}-name-hu`}>Név (HU)</label>
            <input
                id={`${idPrefix}-name-hu`}
                type="text"
                value={values.name.hu}
                readOnly={readOnly}
                onChange={(e) => handleTextChange(e, 'name', 'hu')}
            />
            <label htmlFor={`${idPrefix}-name-en`}>Név (EN)</label>
            <input
                id={`${idPrefix}-name-en`}
                type="text"
                value={values.name.en}
                readOnly={readOnly}
                onChange={(e) => handleTextChange(e, 'name', 'en')}
            />
            <label htmlFor={`${idPrefix}-varieties-hu`}>Variációk (HU)</label>
            <input
                id={`${idPrefix}-varieties-hu`}
                type="text"
                value={values.varieties.hu}
                readOnly={readOnly}
                onChange={(e) => handleTextChange(e, 'varieties', 'hu')}
            />
            <label htmlFor={`${idPrefix}-varieties-en`}>Variációk (EN)</label>
            <input
                id={`${idPrefix}-varieties-en`}
                type="text"
                value={values.varieties.en}
                readOnly={readOnly}
                onChange={(e) => handleTextChange(e, 'varieties', 'en')}
            />
            <label htmlFor={`${idPrefix}-price`}>Ár</label>
            <input
                id={`${idPrefix}-price`}
                type="number"
                value={values.price}
                readOnly={readOnly}
                onChange={handlePriceChange}
            />
        </>
    );

}

export default ItemFields;
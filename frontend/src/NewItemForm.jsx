import React, { useState } from "react";
import ItemFields from "./ItemFields";

const NewItemForm = ({ onCancel, onAddItem }) => {
    const [newItem, setNewItem] = useState({
        name: {hu: "", en: ""},
        varieties: { hu: "", en: "" },
        price: "",
        visible: true,
    });

    const handleTextChange = (e, field, lang) => {
        setNewItem({
            ...newItem,
            [field]: {
                ...newItem[field],
                [lang]: e.target.value
            }
        })
    }

    const handlePriceChange = (e) => {
        setNewItem({
            ...newItem, 
            price: e.target.value.length > 0 ? parseInt(e.target.value) : ''
        });
    }

    return (
        <div className="border-top border-primary-subtle pt-3">
            <p className="h6 mb-0">Új tétel:</p>

            <div className="row g-2 align-items-center py-3">
                <div className="col-12 col-md">
                    <div className="row gx-2 gy-3">
                        <ItemFields 
                            idPrefix="new"
                            values={newItem}
                            readOnly={false}
                            handleTextChange={handleTextChange}
                            handlePriceChange={handlePriceChange}
                        />
                    </div>
                </div>
                <div className="col-12 col-md-auto d-flex flex-md-column flex-lg-row align-self-start align-self-lg-center column-gap-2 row-gap-3">
                    <button
                        className="btn btn-success flex-fill"
                        type="button"
                        title="Hozzáadás"
                        aria-label="Hozzáadás"
                        onClick={() => onAddItem(newItem)}>
                            <i className="bi bi-check-lg"></i>
                    </button>
                    <button
                        className="btn btn-danger flex-fill"
                        type="button"
                        title="Mégse"
                        aria-label="Mégse"
                        onClick={onCancel}>
                            <i className="bi bi-x-lg"></i>
                    </button>
                </div>
            </div>

        </div>
    );
}

export default NewItemForm;
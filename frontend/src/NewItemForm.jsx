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
        <>
            <p>Új tétel:</p>

            <ItemFields 
                idPrefix="new"
                values={newItem}
                readOnly={false}
                handleTextChange={handleTextChange}
                handlePriceChange={handlePriceChange}
            />

            <button 
                type="button"
                onClick={() => onAddItem(newItem)}>
                    Hozzáadás
            </button>
            <button 
                type="button"
                onClick={onCancel}>
                    Mégse
            </button>
        </>
    );
}

export default NewItemForm;
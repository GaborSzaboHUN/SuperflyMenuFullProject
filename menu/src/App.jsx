import { useState, useEffect } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from './firebase'

const CATEGORY_ORDER = ["hotDrinks", "softDrinks", "foods", "colds"]

function App() {
    const [categories, setCategories] = useState([])
    const [language, setLanguage] = useState("hu")

    useEffect(() => {
        const unsubscribe = onSnapshot(doc(db, "menus", "skylounge"), (snapshot) => {
            setCategories(snapshot.data().categories)
        })
        return unsubscribe
    }, [])



    const addThousandsSeparator = (number) => {
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }

    

    const sortedCategories = CATEGORY_ORDER.map((id) =>
        categories.find((category) => category.id === id)
    ).filter(Boolean)

    return (
        <>
            <div className="fix-border">
                <div className="top-left corner"></div>
                <div className="top-right corner"></div>
                <div className="bottom-left corner"></div>
                <div className="bottom-right corner"></div>
                <div className="language-selector-container">
                    <a 
                        className={`language-selector ${language === "hu" ? "active" : ""}`} 
                        onClick={() => setLanguage("hu")}
                    >
                        HUN
                    </a>
                    <a 
                        className={`language-selector ${language === "en" ? "active" : ""}`} 
                        onClick={() => setLanguage("en")}
                    >
                        ENG
                    </a>
                </div>
            </div>

            <div className="opening-section-wrapper">
                <div className="opening-images-container">
                    <div className="side-images left">
                        <div className="top-image-container"></div>
                        <div className="top-image-container"></div>
                    </div>
                    <div className="center-images">
                        <div className="pizza-container"></div>
                        <div className="menu-image-container">
                            <img
                                src={language === "hu" ? "/assets/img/Menu_group.svg" : "/assets/img/Menu_group_ENG.svg"}
                                alt={language === "hu" ? "Menü" : "Menu"}
                            />
                        </div>
                        <div className="logo-container"></div>
                    </div>
                    <div className="side-images right">
                        <div className="top-image-container"></div>
                        <div className="top-image-container"></div>
                    </div>
                </div>
            </div>

            <main>
                <div className="products-containers-wrapper">

                    {sortedCategories.map((category) => (
                        <div key={category.id} className={`${category.id.toLowerCase()}-main-container`}>
                            <h2 className="product-category-title">{category.name[language]}</h2>
                            {
                                category.items
                                .filter((item) => item.visible)
                                .map((item) => (
                                    <div className={`${category.id.toLowerCase()}-container`} key={item.id}>
                                        <p className="product-name">{item.name[language]} <span>{item.varieties[language]}</span></p>
                                        <p className="product-price">{addThousandsSeparator(item.price)} <span>Ft</span></p>
                                    </div>
                                ))
                            }
                        </div>
                    ))}

                    <div className="vertical-border"></div>
                    <div className="horizontal-border"></div>
                </div>
            </main>
        </>
    )}

export default App

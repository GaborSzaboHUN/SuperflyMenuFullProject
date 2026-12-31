import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import Login, { ADMIN_EMAILS } from "./Login";
import MenuItem from "./MenuItem";
import NewItemForm from "./NewItemForm";
import MenuSkeleton from "./MenuSkeleton";

import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

const MIN_SKELETON_TIME = 300;

const App = () => {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editingItemId, setEditingItemId] = useState(null);
    const [draft, setDraft] = useState(null);
    const [messages, setMessages] = useState([]);
    const [addingCategoryId, setAddingCategoryId] = useState(null);
    const [activeCategoryId, setActiveCategoryId] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);



    // - - - - - - LOADING MENU FROM BACKEND WHEN ADMIN LOGGED IN

    const fetchMenu = async () => {
        setLoading(true);
        const startTime = Date.now();

        try {
            const snapshot = await getDoc(doc(db, "menus", "skylounge"));
            const data = snapshot.data();
            setCategories(data.categories || []);
        } catch (error) {
            console.error("Hiba a menü betöltésekor:", error);
        } finally {
            const elapsedTime = Date.now() - startTime;
            const remaining = MIN_SKELETON_TIME - elapsedTime;

            if (remaining > 0) {
                setTimeout(() => setLoading(false), remaining);
            } else {
                setLoading(false);
            }
        }
    };



    // - - - - - - SAVE THE WHOLE MENU TO FIRESTORE
    const saveMenu = async (newCategories) => {
        await setDoc(doc(db, "menus", "skylounge"), { categories: newCategories });
        setCategories(newCategories);
    };


    // - - - - - - WHEN THE ADMIN LOGGED IN, FETCH THE MENU FROM BACKEND
    useEffect(() => {
        if (isAdmin) {
            fetchMenu();
        }
    }, [isAdmin]);



    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser && ADMIN_EMAILS.includes(firebaseUser.email)) {
                setUser(firebaseUser);
                setIsAdmin(true);
            } else {
                setUser(null);
                setIsAdmin(false);
            }
            setAuthLoading(false);
        });
    
        return () => unsubscribe();
    }, []);



    // - - - - - - LOGOUT HANDLER
    const handleLogout = async () => {
        await signOut(auth);
        setCategories([]);
        setEditingItemId(null);
        setDraft(null);
        setMessages([]);
        setAddingCategoryId(null);
    };



    // - - - - - - SHOW A TEMPORARY MESSAGE (e.g. "Item saved" or "Item hidden")

    const showMessage = (text) => {
        const message = {
            id: Date.now(),
            text: text
        }

        setMessages( prevMessages => [message, ...prevMessages]);

        setTimeout(() => {
            setMessages(prevMessages => prevMessages.filter(msg => msg.id !== message.id));
        }, 3000); 
    }



    // - - - - - - VALIDATE PRODUCT DATA

    const validateProductData = (item) => {
        if (!item.name.hu?.trim() || !item.name.en?.trim()) {
            alert("A név mező nem lehet üres egyik nyelven sem!");
            return false;
        }

        if (item.price === '' || isNaN(item.price) || item.price < 0) {
            alert("Az ár mező nem lehet üres, és csak pozitív számot tartalmazhat!");
            return false;
        }

        return true;
    }



    // - - - - - - START / END EDITING 
    const startEditing = (item) => {
        setAddingCategoryId(null);
        setEditingItemId(item.id);
        setDraft({...item});
    }

    const endEditing = () =>{
        setEditingItemId(null);
        setDraft(null);
    }

    const startAdding = (categoryId) => {
        endEditing();
        setAddingCategoryId(categoryId);
    }

    const handleSave = async (categoryId) => {
        if(!validateProductData(draft)) return;

        try {
            const newCategories = categories.map((category) =>
                category.id !== categoryId
                    ? category
                    : {
                        ...category,
                        items: category.items.map((i) => (i.id === draft.id ? draft : i)),
                    }
            );
            
            await saveMenu(newCategories);
    
            showMessage(`${draft.name.hu} mentve.`);
            endEditing();
        } catch (error) {
            console.error("Hiba a mentés során:", error.message);
            alert("Nem sikerült menteni. Ellenőrizd az internetkapcsolatot, és próbáld újra.");
        }
    }



    // - - - - - - HANDLE INPUT CHANGES FOR DRAFT ITEM

    const handlePriceChange = (e) => {
        setDraft({
            ...draft, 
            price: e.target.value.length > 0 ? parseInt(e.target.value) : ''
        });
    }

    const handleTextChange = (e, field, lang) => {
        setDraft({
            ...draft,
            [field]: {
                ...draft[field],
                [lang]: e.target.value
            }
        })
    }



    // - - - - - - TOGGLE ITEM VISIBILITY

    const handleToggleVisible = async (categoryId, item) => {
        try {
            const newCategories = categories.map((category) =>
                category.id !== categoryId
                    ? category
                    : {
                        ...category,
                        items: category.items.map((i) =>
                            i.id === item.id ? { ...i, visible: !i.visible } : i
                        ),
                    }
            );
            
            await saveMenu(newCategories);
            endEditing();
            
            showMessage(item.visible 
                ? `${item.name.hu} elrejtve.` 
                : `${item.name.hu} megjelenítve.`
            )

        } catch (error) {
            console.error("Hiba a láthatóság váltásakor:", error.message);
            alert("Nem sikerült váltani a láthatóságot. Ellenőrizd az internetkapcsolatot, és próbáld újra.");
        }
    }



    // - - - - - - HANDLE DELETING AN ITEM

    const handleDeleteItem = async (categoryId, item) => {
        try {
            const answer = confirm(
                `Biztosan törlöd a következő tételt?\n${item.name.hu}`
            );

            if (!answer) return;

            endEditing();
            
            const newCategories = categories.map((category) =>
                category.id !== categoryId
                    ? category
                    : {
                        ...category,
                        items: category.items.filter((i) => i.id !== item.id),
                    }
            );
            
            await saveMenu(newCategories);
            showMessage(`${item.name.hu} törölve.`)
            
        } catch (error) {
            console.error("Hiba a tétel törlésekor:", error.message);
            alert("Nem sikerült törölni a tételt. Ellenőrizd az internetkapcsolatot, és próbáld újra.");
        }
    }



    // - - - - - - HANDLE ADDING A NEW PRODUCT

    const handleAddNewProduct = async (categoryId, newItem) => {
        if (!validateProductData(newItem)) return;

        try {
            const itemWithId = { ...newItem, id: `${categoryId}-${Date.now()}` };

            const newCategories = categories.map((category) =>
                category.id !== categoryId
                    ? category
                    : { ...category, items: [...category.items, itemWithId] }
            );
            
            await saveMenu(newCategories);
            setAddingCategoryId(null);

            showMessage(`${newItem.name.hu} hozzáadva.`);

        } catch (error) {
            console.error("Hiba az új tétel hozzáadásakor:", error.message);
            alert("Nem sikerült hozzáadni az új tételt. Ellenőrizd az internetkapcsolatot, és próbáld újra.");
        }
    }



    // - - - - - - OBSERVER FOR ACTIVE CATEGORY HIGHLIGHTING

    useEffect(() => {
        const sections = document.querySelectorAll("section.card");
    
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveCategoryId(entry.target.id.replace("category-", ""));
                }
            });
        }, { rootMargin: "-30% 0px -60% 0px" });
    
        sections.forEach((section) => observer.observe(section));
    
        return () => observer.disconnect();
    }, [categories]);



    // - - - - - - RENDERING THE LOGIN COMPONENT IF NOT ADMIN

    if (authLoading) {
        return (
            <main className="min-vh-100 d-flex justify-content-center align-items-center bg-body-tertiary">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Betöltés...</span>
                </div>
            </main>
        );
    }

    if (!isAdmin) {
        return <Login />;
    }



    // - - - - - - RENDERING THE ADMIN PANEL WITH MENU CATEGORIES AND ITEMS

    return (
        <main className="bg-body-tertiary min-vh-100">

            {/* - - - - - - HEADER SECTION */}
            <header className="navbar sticky-top border-bottom px-lg-4 px-3 bg-white">
                <span className="navbar-brand fw-semibold">SkyLounge Admin</span>
    
                <nav className="col-12 col-lg-auto order-last order-lg-0">
                    <ul className="navbar-nav flex-row gap-3 flex-nowrap overflow-x-auto">
                        {categories.map((category) => (
                            <li key={category.id} className="nav-item">
                                <a
                                    className={`nav-link text-nowrap ${activeCategoryId === category.id ? "active" : ""}`}
                                    href={`#category-${category.id}`}
                                    data-text={category.name.hu}
                                    aria-current={activeCategoryId === category.id ? "true" : undefined}
                                    onClick={() => setActiveCategoryId(category.id)}
                                >
                                    {category.name.hu}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
    
                <div className="d-flex align-items-center gap-4">
                    <span className="text-secondary small">Szia, <strong>{user?.displayName}</strong>!</span>
                    <button
                        onClick={handleLogout}
                        className="btn btn-light"
                        title="Kijelentkezés"
                        aria-label="Kijelentkezés"
                        type="button"
                    >
                        <i className="bi bi-box-arrow-right"></i>
                    </button>
                </div>
            </header>

            <div className="container-fluid py-4 px-lg-4">
                {/* - - - - - - VISIBILITY CHANGE */}
                <div className="toast-container position-fixed top-0 end-0 p-2 mt-5">
                    {messages.map(message => (
                        <div 
                            key={message.id}
                            role="status"
                            className="toast show bg-success-subtle text-success-emphasis border-0 shadow-sm mb-2"
                        >
                            <div className="toast-body py-2">{message.text}</div>
                        </div>
                    ))}
                </div>
                    

                {/* - - - - - - LOADING */}
                {loading && <MenuSkeleton />}

                {/* - - - - - - CATEGORIES AND ITEMS LIST */}
                {!loading && categories.map((category) => (
                    <section 
                        key={category.id}
                        id={`category-${category.id}`}
                        className="card border-0 shadow-sm mb-4"
                    >
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <div className="d-flex flex-wrap align-items-baseline gap-2">
                                    <h2 className="h5 mb-0">{category.name.hu} ({category.name.en})</h2>
                                    <span className="small text-secondary text-nowrap">{category.items.length} tétel</span>
                                </div>
                                
                                <button
                                    title="Új tétel"
                                    aria-label="Új tétel"
                                    className="btn btn-outline-primary btn-circle border-2 rounded-circle"
                                    type="button"
                                    onClick={() => startAdding(category.id)}
                                    disabled={addingCategoryId === category.id}
                                >
                                    <i className="bi bi-plus-lg"></i>
                                </button>
                                
                            </div>
                            <ul className="list-unstyled mb-0 item-list">
                                {category.items.map((item) => {
                                    
                                    return (
                                        <MenuItem 
                                            key={item.id}
                                            item={item}
                                            draft={draft}
                                            editingItemId={editingItemId}
                                            handleTextChange={handleTextChange}
                                            handlePriceChange={handlePriceChange}
                                            startEditing={startEditing}
                                            handleSave={() => handleSave(category.id)}
                                            handleToggleVisible={() => handleToggleVisible(category.id, item)}
                                            handleDelete={() => handleDeleteItem(category.id, item)}
                                        />
                                    )
                                })}
                            </ul>

                            {
                                addingCategoryId === category.id && (
                                    <NewItemForm
                                    onCancel={() => setAddingCategoryId(null)}
                                    onAddItem={(item) => handleAddNewProduct(category.id, item)}
                                    />
                                )
                            }
                        </div>

                    </section>
                ))}
            </div>
        </main>
    );
};

export default App;

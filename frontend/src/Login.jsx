import { useState } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "./firebase";

// .env:   VITE_ADMIN_EMAILS=first@gmail.com,second@gmail.com   (one string)
// result: ["first@gmail.com", "second@gmail.com"]               (a list)
export const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim());

const Login = () => {
    const [error, setError] = useState("");

    const handleGoogleLogin = async () => {
        setError("");
        try {
            const result = await signInWithPopup(auth, googleProvider);
    
            if (!ADMIN_EMAILS.includes(result.user.email)) {
                await signOut(auth);
                setError("Ez a Google-fiók nem jogosult az admin felület használatára.");
            }
        } catch (error) {
            if (error.code !== "auth/popup-closed-by-user") {
                setError("A bejelentkezés nem sikerült. Próbáld újra!");
            }
        }
    };

    return (
        <main className="min-vh-100 d-flex flex-column justify-content-center align-items-center px-3 bg-body-tertiary">
            <div className="card border-0 shadow-sm w-100 login-card">
                <div className="card-body text-center p-4">
                    <img src="/_Superfly logos.svg" alt="Superfly logó" className="mb-4 mt-3 login-logo"/>
                    <h1 className="h4 fw-semibold mb-2">Superfly Admin</h1>
                    <p className="text-secondary small mb-4">A folytatáshoz kérjük, jelentkezz be az adminisztrátori Google-fiókoddal!</p>
                    {!!error && (
                        <div className="alert alert-danger d-flex gap-2 align-items-start text-start small py-2" role="alert">
                            <i className="bi bi-exclamation-triangle-fill"></i>
                            <span>{error}</span>
                        </div>
                    )}
                    <button
                        type="button"
                        className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2"
                        onClick={handleGoogleLogin}
                    >
                        <i className="bi bi-google"></i>
                        Bejelentkezés Google-fiókkal
                    </button>
                    <div className="d-flex gap-2 mt-3 justify-content-center align-items-center">
                        <i className="bi bi-lock-fill text-body-tertiary small"></i>
                        <p className="small text-body-tertiary m-0">Csak engedélyezett adminisztrátoroknak</p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Login;
import { GoogleLogin, googleLogout } from "@react-oauth/google";
import { useState } from "react";

// .env:   VITE_ADMIN_EMAILS=first@gmail.com,second@gmail.com   (one string)
// result: ["first@gmail.com", "second@gmail.com"]               (a list)
const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim());

const Login = ({ onLoginSuccess }) => {
    const [error, setError] = useState("");

    const handleSuccess = (credentialResponse) => {

        try {
            const payloadBase64 = credentialResponse.credential.split('.')[1];
            const binaryString = atob(payloadBase64);
            const bytes = Uint8Array.from(binaryString, (char) => char.charCodeAt(0));
            const decodedPayload = JSON.parse(new TextDecoder().decode(bytes));

            if (ADMIN_EMAILS.includes(decodedPayload.email)) {
                // 1. param: user data (name, email) - for display
                // 2. param: the raw token - we will send this to the backend
                onLoginSuccess(decodedPayload, credentialResponse.credential);
            } else {
                setError("Ez a Google-fiók nem jogosult az admin felület használatára.");
                googleLogout();
            }
        } catch (error) {
            console.error("Token decoding error:", error);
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
                    <GoogleLogin
                        onSuccess={handleSuccess}
                        onError={() => setError("A bejelentkezés nem sikerült. Próbáld újra!")}
                        locale="hu"
                        text="signin_with"
                        theme="outline"
                        size="large"
                    />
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
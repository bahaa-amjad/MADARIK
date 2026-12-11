export const ADMIN_NAME = "admin";
export const ADMIN_PASSWORD = "admin";

const adminAuthKey = "m-admin-auth";
const adminAuthEvent = "madarik-admin-auth";

export function isAdminAuthenticated() {
    try {
        return localStorage.getItem(adminAuthKey) === "true";
    } catch {
        return false;
    }
}

export function authenticateAdmin(name, password) {
    if (name !== ADMIN_NAME || password !== ADMIN_PASSWORD) {
        return false;
    }

    try {
        localStorage.setItem(adminAuthKey, "true");
        window.dispatchEvent(new Event(adminAuthEvent));
        return true;
    } catch {
        return false;
    }
}

export function clearAdminAuthentication() {
    try {
        localStorage.removeItem(adminAuthKey);
        window.dispatchEvent(new Event(adminAuthEvent));
    } catch {
        return false;
    }
    return true;
}

export function subscribeToAdminAuth(callback) {
    const handleAuthChange = () => callback(isAdminAuthenticated());
    window.addEventListener(adminAuthEvent, handleAuthChange);
    window.addEventListener("storage", handleAuthChange);
    return () => {
        window.removeEventListener(adminAuthEvent, handleAuthChange);
        window.removeEventListener("storage", handleAuthChange);
    };
}

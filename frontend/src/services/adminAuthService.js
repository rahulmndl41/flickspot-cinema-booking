import API from "./api";

// Admin Login
export const loginAdmin = async(email, password) => {
    const response = await API.post("/admin/login", {
        email,
        password,
    });

    const token = response.data.token;

    localStorage.setItem("adminToken", token);

    return response.data;
};

// Admin Logout
export const logoutAdmin = () => {
    localStorage.removeItem("adminToken");
};

// Check Admin Login
export const isAdminAuthenticated = () => {
    return Boolean(localStorage.getItem("adminToken"));
};
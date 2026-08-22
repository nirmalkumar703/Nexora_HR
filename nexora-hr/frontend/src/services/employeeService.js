import api from "./api";

export async function getMyProfile() {
    return api.get("/employees/me");
}

export async function updateMyProfile(profileData) {
    return api.put("/employees/me", profileData);
}
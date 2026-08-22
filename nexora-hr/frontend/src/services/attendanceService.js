import api from "./api";

export async function getTodayAttendance() {
    return api.get("/attendance/today");
}

export async function checkIn() {
    return api.post("/attendance/check-in");
}

export async function checkOut() {
    return api.post("/attendance/check-out");
}

export async function getAttendanceHistory() {
    return api.get("/attendance/history");
}
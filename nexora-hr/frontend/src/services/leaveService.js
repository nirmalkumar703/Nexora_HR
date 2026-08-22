import api from "./api";


// =====================================================
// EMPLOYEE
// =====================================================

export async function getMyLeaveRequests() {
    return api.get("/leave");
}

export async function createLeaveRequest(
    leaveData
) {
    return api.post(
        "/leave",
        leaveData
    );
}

export async function getLeaveRequestById(
    id
) {
    return api.get(`/leave/${id}`);
}


// =====================================================
// HR
// =====================================================

export async function getAllLeaveRequests() {
    return api.get("/leave/all");
}

export async function approveLeaveRequest(
    id
) {
    return api.put(
        `/leave/${id}/approve`
    );
}

export async function rejectLeaveRequest(
    id,
    hr_comment
) {
    return api.put(
        `/leave/${id}/reject`, {
            hr_comment,
        }
    );
}
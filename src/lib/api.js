import Cookies from 'js-cookie';

// Remove trailing slash if present
const BASE_URL = (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const API_KEY = process.env.NEXT_PUBLIC_API_AUTH_KEY;

// Log configuration on load (only in development)
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    console.log('[API Config] BASE_URL:', BASE_URL);
    console.log('[API Config] API_KEY:', API_KEY ? 'Set' : 'Not Set');
}

const handleUnauthorized = () => {
    Cookies.remove('userId');
    Cookies.remove('userEmail');
    Cookies.remove('menuData');
    Cookies.remove('role');
    window.location.href = '/login';
};

async function fetchAPI(endpoint, options = {}) {
    const { method = 'GET', body = null } = options;

    const url = `${BASE_URL}${endpoint}`;
    
    const config = {
        method,
        headers: {
            'x-api-key': API_KEY,
            'Content-Type': 'application/json'
        }
    };

    if (body) {
        config.body = JSON.stringify(body);
    }

    try {
        console.log(`[API] ${method} ${url}`);
        
        const res = await fetch(url, config);
        
        if (res.status === 401) {
            handleUnauthorized();
            throw new Error("Session expired. Redirecting to login.");
        }

        if (!res.ok) {
            const errorBody = await res.json().catch(() => ({ message: res.statusText }));
            const error = new Error(errorBody.message || `An error occurred: ${res.status}`);
            error.status = res.status;
            console.error(`[API Error] ${method} ${url}:`, error);
            throw error;
        }
        
        return res.json();
    } catch (error) {
        // Detect CORS errors
        if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
            console.error(`[CORS Error] Failed to fetch from ${url}`);
            console.error('This is likely a CORS issue. Make sure:');
            console.error('1. Backend allows requests from', window.location.origin);
            console.error('2. Backend CORS headers include proper Access-Control-Allow-* headers');
            console.error('3. API_KEY is correctly configured if required');
            
            throw new Error(
                `Cannot connect to backend at ${BASE_URL}. ` +
                `This is likely a CORS issue. Check browser console for details.`
            );
        }
        throw error;
    }
}

export async function login(email, password) {
    try {
        const userDataResponse = await fetchAPI(`/api/getUsersDataWithEmail?email=${email}`);

        if (!userDataResponse.success || !userDataResponse.data) {
            throw new Error("Invalid email or password.");
        }
        const user = userDataResponse.data;

        if (user.password !== password) {
            throw new Error("Invalid email or password.");
        }

        const userProfileResponse = await fetchAPI(`/api/getUsersProfileDataWithUserId?userId=${user._id}`);
        if (!userProfileResponse.success || !userProfileResponse.data) {
            throw new Error("Could not find user profile.");
        }
        const userProfile = userProfileResponse.data;

        const roleDataResponse = await fetchAPI(`/api/getRoleDataWithId?RoleID=${userProfile.roleId}`);
        if (!roleDataResponse.success || !roleDataResponse.data) {
            throw new Error("Could not determine user role.");
        }
        const roleData = roleDataResponse.data;

        const menuDataResponse = await fetchAPI(`/api/getMenuDataWithID?MenuID=${roleData.menuId}`);
        if (!menuDataResponse.success || !menuDataResponse.data) {
            throw new Error("Could not fetch menu data.");
        }
        const menuData = menuDataResponse.data;

        Cookies.set('userId', user._id, { expires: 1 });
        Cookies.set('userEmail', user.email, { expires: 1 });
        Cookies.set('menuData', JSON.stringify(menuData), { expires: 1 });
        Cookies.set('role', roleData.roleName, { expires: 1 });

        return { success: true, data: { userId: user._id, email: user.email, menuData, role: roleData.roleName } };
    } catch (error) {
        console.error('Login failed:', error);
        return { success: false, message: error.message };
    }
}

export async function getUpdatedMenuData(roleId) {
    try {
        if (!roleId) {
            throw new Error("Role ID is required to get menu data.");
        }

        const roleDataResponse = await fetchAPI(`/api/getRoleDataWithId?RoleID=${roleId}`);
        if (!roleDataResponse.success || !roleDataResponse.data) {
            throw new Error("Could not determine role details for sidebar refresh.");
        }
        const roleData = roleDataResponse.data;

        const menuDataResponse = await fetchAPI(`/api/getMenuDataWithID?MenuID=${roleData.menuId}`);
        if (!menuDataResponse.success || !menuDataResponse.data) {
            throw new Error("Could not fetch new menu data for the updated role.");
        }
        
        return { success: true, data: menuDataResponse.data, newRoleName: roleData.roleName };

    } catch (error) {
        console.error('Failed to get updated menu data:', error);
        return { success: false, message: error.message };
    }
}

export async function getLeadsData({ requesterId, page = 1, size = 10 }) {
    return fetchAPI(`/api/getLeadsDataWithRequesterId?requesterId=${requesterId}&page=${page}&size=${size}`);
}

export async function getNotifications(userId, page = 1, size = 10) {
    if (!userId) {
        console.error("getNotifications: userId is required");
        return { success: false, data: [] };
    }
    return fetchAPI(`/api/notifications?userId=${userId}&page=${page}&size=${size}`);
}


export async function markNotificationsAsRead(notificationIds) {
    if (!notificationIds || notificationIds.length === 0) {
        return { success: false, message: "No notification IDs provided." };
    }
    return fetchAPI(`/api/notifications/mark-as-read`, {
        method: 'POST',
        body: { notificationIds }
    });
}

export async function assignLead({ leadId, assignedAgentId, requesterId }) {
    return fetchAPI(`/api/assignLead`, {
        method: 'PATCH',
        body: { leadId, assignedAgentId, requesterId }
    });
}

export async function patchLeadStatus({ leadId, status, requesterId }) {
    const endpoint = `/api/patchLeadStatus?leadId=${leadId}&requesterId=${requesterId}`;
    return fetchAPI(endpoint, {
        method: 'PATCH',
        body: { status }
    });
}

export async function updateLeadRemarks({ leadId, remarks, requesterId }) {
    return fetchAPI('/api/updateLeadRemarks', {
        method: 'PATCH',
        body: { leadId, remarks, requesterId }
    });
}

export async function getFlattenedMasterUsersData({ page = 1, size = 10, search = '' }) {
    return fetchAPI(`/api/getFlattenedMasterUsersData?page=${page}&size=${size}&search=${search}`);
}

export async function replyToVisitor({ leadId, message, senderId }) {
    return fetchAPI(`/api/replyToVisitor`, {
        method: 'POST',
        body: { leadId, message, senderId }
    });
}

export async function coreCoWorkingSpaceData({ page = 1, size = 10 }) {
    return fetchAPI(`/api/coreCoWorkingSpaceData?page=${page}&size=${size}`);
}

export async function coreManagedOfficeData({ page = 1, size = 10 }) {
    return fetchAPI(`/api/coreManagedOfficeData?page=${page}&size=${size}`);
}

export async function coreOfficeSpaceData({ page = 1, size = 10 }) {
    return fetchAPI(`/api/coreOfficeSpaceData?page=${page}&size=${size}`);
}

export async function postVisitUsersData(visitorData) {
    return fetchAPI('/api/postVisitUsersData', {
        method: 'POST',
        body: visitorData,
    });
}

export async function postLeadData(leadData) {
    return fetchAPI('/api/postLeadData', {
        method: 'POST',
        body: leadData,
    });
}

export async function getUsersProfileDataWithUserId(userId) {
    return fetchAPI(`/api/getUsersProfileDataWithUserId?userId=${userId}`);
}

export async function updateUserRole(userId, roleId) {
    return fetchAPI('/api/(roles)/putRoleWithUserId', {
        method: 'PUT',
        body: { userId, roleId }
    });
}
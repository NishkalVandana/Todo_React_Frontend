const API_URL = import.meta.env.VITE_API_URL

export const apiRequest = async (endpoint, options = {}) => {

    let accessToken = localStorage.getItem("access_token")

    let response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            ...options.headers,
            Authorization: accessToken ? `Bearer ${accessToken}` : "",
        },
    })

    // If access token expired
    if (response.status === 401) {

        const refreshToken = localStorage.getItem("refresh_token")

        if (!refreshToken) {
            localStorage.clear()
            window.location.href = "/login"
            return
        }

        const refreshResponse = await fetch(`${API_URL}/api/refresh`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${refreshToken}`
            }
        })

        if (!refreshResponse.ok) {
            localStorage.clear()
            window.location.href = "/login"
            return
        }

        const data = await refreshResponse.json()

        localStorage.setItem("access_token", data.access_token)
        
        response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                ...options.headers,
                Authorization: `Bearer ${data.access_token}`,
            },
        })
    }

    return response
}
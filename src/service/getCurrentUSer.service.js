import headerToken from "../lib/headerToken";

export async function getUser() {
    const headers = await headerToken();
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/users/me`,
            {
                method: "GET",
                headers: headers,
                cache: 'no-store'
            }
        )
        if (!res.ok) {
            throw new Error("Failed to fetch order hz", res.status)
        }
        const result = await res.json();
        return result.payload
    }
    catch (error) {
        console.log("Error : ", error)
        return [];
    }
}
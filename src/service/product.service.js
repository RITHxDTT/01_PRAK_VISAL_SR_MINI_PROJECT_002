

import headerToken from "../lib/headerToken"
export async function getAllProduct() {
    const header = await headerToken();
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/products`, {
            method: "GET",
            headers: header,
            // cache: 'no-store',
            next: { tags: ['products'] }
        })
        if (!res.ok) {
            throw new Error("Failed to fetch product hz", res.status)
        }
        const result = await res.json()
        return result.payload
    }
    catch (error) {
        console.log("Error : ", error)
        return [];
    }

}

export async function viewProduct(id) {
    try {
        const headers = await headerToken();
        const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/products/${id}`, {
            method: "GET",
            headers: headers,
            cache: 'no-store'
        });

        if (!res.ok) {
            console.error(`Failed to fetch product ${id}:`, res.status);
            return null;
        }

        const result = await res.json();

        return result?.payload;
    } catch (error) {
        console.error("Error in viewProduct:", error);
        return null;
    }
}

export async function createProductService(productData) {
    try {
        const headers = await headerToken();
        const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/products`, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(productData),
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Failed to create product");
        }

        return await res.json();
    } catch (error) {
        console.error("Error in createProduct:", error);
        throw error;
    }
}




export async function deleteProductService(id) {
    try {
        const headers = await headerToken();
        const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/products/${id}`, {
            method: "DELETE",
            headers: headers,
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Failed to delete product");
        }
        return await res.json();
    } catch (error) {
        console.error("Error in deleteProduct:", error);
        throw error;
    }
}


export async function updateProductService(id, body) {
    const header = await headerToken();
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/products/${id}`, {
            method: "PUT",
            headers: {
                ...header,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Failed to update product");
        }
        return await res.json();
    } catch (error) {
        console.error("Update Error:", error);
        throw error;
    }
}
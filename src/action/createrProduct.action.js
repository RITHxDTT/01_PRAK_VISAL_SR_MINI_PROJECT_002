"use server";

import { revalidatePath } from "next/cache";

export async function productAction() {
    revalidatePath("/manage-products"); 
}
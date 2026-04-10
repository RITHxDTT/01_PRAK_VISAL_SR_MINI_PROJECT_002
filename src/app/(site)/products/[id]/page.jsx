import { viewProduct } from "../../../../service/product.service";
// import ProductDetailComponent from "../../../../components/shop/ShopCardComponent";
import { notFound } from "next/navigation";
import ProductDetails from "../../../../components/ProductDetails";

export default async function Page({ params }) {
    

    const { id } = await params;

 
    const product = await viewProduct(id);


    if (!product) {
        notFound();
    }

    return (
        <main className="container mx-auto py-10 px-4">
            <ProductDetails product={product} />
        </main>
    );
}
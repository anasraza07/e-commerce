import { useEffect, useState } from "react";
import Header from "../components/Header";
import Modal from "../components/Modal";
import Products from "../components/Products";

function Home({ products, searchInput, filters }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState({})

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "auto"
        }
    }, [isOpen])

    return (
        <>
            <main className="py-10">
                <h2 className="text-3xl font-semibold mb-8 text-center text-indigo-400">
                    Featured Products
                </h2>
                <Products products={products} filters={filters} searchInput={searchInput} setIsOpen={setIsOpen}
                    setSelectedProduct={setSelectedProduct} />
                <Modal isOpen={isOpen} selectedProduct={selectedProduct}
                    setIsOpen={setIsOpen} />
            </main>
        </>
    )
}

export default Home
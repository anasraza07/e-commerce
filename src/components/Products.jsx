import { FaCartPlus } from "react-icons/fa";
import { getPrices } from "../utils/helpers";

function Products({ products, filters, searchInput, setIsOpen, setSelectedProduct }) {
  const searchProducts = products.filter(product => {
    return (product.title.toLowerCase().includes(searchInput) ||
      product.category.toLowerCase().includes(searchInput)) &&
      (filters.includes("all") || !filters.length ||
        filters.includes(product.category.toLowerCase()))
  })

  const openModal = (id) => {
    setIsOpen(true);
    setSelectedProduct(searchProducts.find(product => product.id == id));
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {searchProducts.map(({ id, title, thumbnail, price, rating, discountPercentage }) => {
        const { fullPrice } = getPrices(price, discountPercentage);

        return (
          <div key={id} className="w-full max-w-xs mx-auto bg-gray-800 border border-gray-700 rounded-xl shadow-md hover:shadow-2xl hover:scale-[101%] transition flex flex-col justify-between overflow-hidden relative">
            <div className="h-50">
              <img className="w-full h-full object-cover object-top rounded-xl" src={thumbnail}
                alt={title} />
              <button className="absolute bottom-3 right-3 bg-indigo-600 rounded-full p-3 hover:bg-indigo-700 transition cursor-pointer" onClick={() => openModal(id)}>
                <FaCartPlus size="1.3em" color="white" /></button>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-medium line-clamp-2">{title}</h3>
              <p className="text-lg font-semibold mt-1 inline-block">
                ${price}</p>
              <p className="text-lg font-medium mt-1 inline-block line-through text-gray-400 ml-3">
                ${fullPrice.toFixed(2)}</p>
              <p className="text-sm text-gray-400 mt-1">
                ⭐ {rating.toFixed(1)}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Products
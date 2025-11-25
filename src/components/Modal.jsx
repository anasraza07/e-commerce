/* eslint-disable no-unused-vars */
import { useContext, useRef, useState } from "react";
import { getPrices } from "../utils/helpers"
import { CartContext } from "../context/CartContext";

function Modal({ isOpen, selectedProduct, setIsOpen }) {
  const modalRef = useRef();
  let [quantityCount, setQuantityCount] = useState(1);
  const { setCart } = useContext(CartContext);

  const { id, thumbnail, title, description, rating, reviews, price, discountPercentage } = selectedProduct;

  const { fullPrice, savedPrice } = getPrices(price, discountPercentage);

  const closeModal = (e) => {
    if (modalRef.current == e.target) {
      setIsOpen(false)
    }
  };

  const addToCart = () => {
    setCart(prevCart => {
      prevCart.map(cartItem =>
        cartItem.id == id ? {
          ...cartItem, quantityCount: cartItem.quantityCount++
        } : cartItem
      )

      return [{
        id, thumbnail, title, price, fullPrice, quantityCount, savedPrice
      }, ...prevCart]
    })
    setIsOpen(false)
  }

  return (
    <>
      {isOpen && <div ref={modalRef} onClick={closeModal} className={`modal fixed inset-0 z-20 w-full h-full bg-black/70 backdrop-blur-sm transition-all duration-300 flex justify-center items-center`}>
        <div onClick={(e) => e.stopPropagation()} className="modal-content relative w-[95%] max-w-5xl max-h-[90vh] bg-gray-800 border border-gray-700 rounded-3xl p-6 md:p-8 overflow-y-auto shadow-2xl flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/3 flex justify-center items-center">
            <img src={thumbnail} alt="" className="w-full h-auto max-h-[350px] object-cover object-top rounded-2xl shadow-md" />
          </div>

          <div className="flex-1 flex flex-col justify-between gap-5 text-gray-100">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2 text-indigo-400">
                {title}
              </h2>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-4">
                {description}
              </p>
              <div className="text-gray-400 text-sm md:text-base mb-6">
                ⭐ {rating.toFixed(1)}
                <span className="ml-2">{reviews.length} Reviews</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-3xl md:text-5xl font-bold text-indigo-500 mt-2">
                  ${price}</div>
                <div>
                  <div className="bg-indigo-300 text-indigo-600 px-4 rounded-sm font-extrabold mb-2">Save ${savedPrice.toFixed(2)}</div>
                  <div className="line-through text-gray-400">${fullPrice.toFixed(2)}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <div className="flex items-center gap-3">
                <span className="font-medium text-sm md:text-base">Quantity</span>
                <div className="flex items-center gap-2 bg-gray-700 px-2 py-1 rounded-full">
                  <button className="bg-gray-600 hover:bg-gray-500 text-white px-3 py-1 rounded-full cursor-pointer font-bold" onClick={() => {
                    if (quantityCount > 1) setQuantityCount(quantityCount - 1)
                  }}>-</button>
                  <span className="text-white font-semibold text-lg">{quantityCount}</span>
                  <button className="bg-gray-600 hover:bg-gray-500 text-white px-3 py-1 rounded-full cursor-pointer font-bold" onClick={() => setQuantityCount(quantityCount + 1)}>+</button>
                </div>
              </div>

              <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 py-2 md:py-3 rounded-xl text-white font-medium text-sm md:text-base transition cursor-pointer" onClick={addToCart}>Add to Cart</button>
            </div>
          </div>

          <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold cursor-pointer">✕</button>
        </div>
      </div>}
    </>
  )
}

export default Modal
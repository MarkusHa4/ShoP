// import { useState } from "react";

// function Card({ T_hits }) {
//   const [btnClik, setBtnClik] = useState(0);

//   return (
//     <>
//       <div className="">
//         {T_hits.map((t_hirt) => (
//           <div className="" key={t_hirt.id}>
//             {/* <img src={t_hirt.img1} alt="img1" /> */}
//           </div>
//         ))}
//       </div>
//     </>
//   );
// }

// export { Card };

// import { useState } from "react";
// import { T_hits } from "../../../../public/array_t_hirts";

// function Card({}) {
//   const [btnClick, setBtnClick] = useState(0);

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
//       {T_hits.map((t_hirt) => (
//         <div
//           key={t_hirt.id}
//           className="border rounded-2xl p-4 shadow hover:shadow-lg transition"
//         >
//           <img
//             src={t_hirt.img1}
//             alt={t_hirt.name || "T-shirt"}
//             className="w-full object-cover rounded-xl mb-2"
//           />
//           <h2 className="text-lg text-white font-semibold ">{t_hirt.name}</h2>

//           <button
//             key={t_hirt.id}
//             className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
//             onClick={() => setBtnClick(btnClick + 1)}
//           >
//             Add to cart ({btnClick})
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export { Card };

import { useState } from "react";
import { ProductModal } from "./ProductModal";
import { T_hits } from "../../../../public/array_t_hirts";
import { CartIcon } from "../store_cart/cart";

function ProductCard({ t_hirt, onOpenModal }) {
  const [showFront, setShowFront] = useState(true);

  const handleImageClick = () => setShowFront((prev) => !prev);

  return (
    <div className="border rounded-2xl p-4 shadow hover:shadow-lg transition bg-[#242424]">
      <img
        src={showFront ? t_hirt.img1 : t_hirt.img2}
        alt={t_hirt.name}
        className="w-full object-cover rounded-xl mb-2 cursor-pointer transition-transform duration-300 hover:scale-102"
        onClick={handleImageClick}
      />
      <p className="text-sm text-center text-gray-500 mt-1">
        Нажмите на изображение, чтобы переключить вид
      </p>
      <h2 className="mt-5 text-lg text-white font-semibold text-center">
        {t_hirt.name}
      </h2>
      <button
        className="mt-2 w-full px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        onClick={() => onOpenModal(t_hirt)}
      >
        Подробнее
      </button>
    </div>
  );
}

function Card() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const openModal = (product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);

  const addToCart = (product, size) => {
    setCartItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: product.name, price: 2500, size: size },
    ]);
    closeModal();
  };

  const handleBuy = () => {
    alert("Покупка оформлена!");
    setCartItems([]);
  };
  const clearCart = () => {
    setCartItems([]);
  };

  const removeItem = (idToRemove) => {
    setCartItems((prev) => prev.filter((item) => item.id !== idToRemove));
  };

  return (
    <>
      {/* Иконка корзины */}
      <div className="  fixed top-4 right-4 z-50">
        <CartIcon
          items={cartItems}
          onBuy={handleBuy}
          onClear={clearCart}
          onRemoveItem={removeItem}
        />
      </div>

      {/* Сетка товаров */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 py-6">
        {T_hits.map((t_hirt) => (
          <ProductCard
            key={t_hirt.id}
            t_hirt={t_hirt}
            onOpenModal={openModal}
          />
        ))}
      </div>

      {/* Модальное окно */}
      <ProductModal
        t_hirt={selectedProduct}
        onClose={closeModal}
        onAddToCart={addToCart}
      />
    </>
  );
}

export { Card };

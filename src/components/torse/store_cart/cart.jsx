import { useState, useEffect, useRef } from "react";

function CartIcon({ items = [], onBuy, onClear, onRemoveItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const cartRef = useRef(null);

  // Закрытие при клике вне корзины
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleCart = () => setIsOpen((prev) => !prev);

  const totalItems = items.length;
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="relative inline-block" ref={cartRef}>
      <div className="">
        <button onClick={toggleCart} className="relative">
          <img
            src="/img/cart.png"
            alt="Корзина"
            className=" bg-black/80 rounded-lg w-17 h-17 object-contain cursor-pointer"
          />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {totalItems}
            </span>
          )}
        </button>
        {/* <button onClick={onBuy}>Купить</button> */}
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white text-black shadow-lg rounded-lg p-4 z-50">
          <h4 className="font-semibold text-lg mb-2">Корзина</h4>
          {items.length === 0 ? (
            <p className="text-gray-500">Пусто</p>
          ) : (
            <>
              <ul className="mb-3 max-h-40 overflow-y-auto">
                {items.map((item, idx) => (
                  <li
                    key={item.id}
                    className="text-sm text-gray-800 flex justify-between items-start mb-1"
                  >
                    <div>
                      • {item.name} <br />
                      <span className="text-xs text-gray-500">
                        Размер: {item.size}
                      </span>{" "}
                      <br />
                      <span>₽{item.price}</span>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-black font-bold hover:text-black text-lg ml-2"
                      title="Удалить"
                    >
                      ✕
                    </button>
                  </li>
                  // <li key={idx} className="text-sm text-gray-800">
                  //   • {item.name} — {item.price}₽
                  // </li>
                ))}
              </ul>
              <p className="font-medium mb-3">Итого: ₽{totalPrice}</p>
              <button
                onClick={(onBuy) => alert("Покупка оформлена!")}
                className="w-full bg-blue-600 text-white py-2  mb-3 rounded-lg hover:bg-blue-700"
              >
                Купить
              </button>

              <button
                onClick={onClear}
                className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
              >
                Очистить корзину
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export { CartIcon };

// import { useState, useEffect, useRef } from "react";

// function CartIcon({ items = [], onBuy, onClear, onRemoveItem }) {
//   const [isOpen, setIsOpen] = useState(false);
//   const cartRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (cartRef.current && !cartRef.current.contains(event.target)) {
//         setIsOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const toggleCart = () => setIsOpen((prev) => !prev);

//   const totalItems = items.length;
//   const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

//   return (
//     <div className="relative inline-block" ref={cartRef}>
//       <button onClick={toggleCart} className="relative">
//         <img
//           src="/img/cart.png"
//           alt="Корзина"
//           className="bg-black/80 rounded-lg w-20 h-20 object-contain cursor-pointer"
//         />
//         {totalItems > 0 && (
//           <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
//             {totalItems}
//           </span>
//         )}
//       </button>

//       {isOpen && (
//         <div className="absolute right-0 mt-2 w-64 bg-white text-black shadow-lg rounded-lg p-4 z-50">
//           <h4 className="font-semibold text-lg mb-2">Корзина</h4>
//           {items.length === 0 ? (
//             <p className="text-gray-500">Пусто</p>
//           ) : (
//             <>
//               <ul className="mb-3 max-h-40 overflow-y-auto">
//                 {items.map((item) => (
//                   <li
//                     key={item.id}
//                     className="text-sm text-gray-800 flex justify-between items-start mb-1"
//                   >
//                     <div>
//                       • {item.name} <br />
//                       <span className="text-xs text-gray-500">
//                         Размер: {item.size}
//                       </span>{" "}
//                       <br />
//                       <span>₽{item.price}</span>
//                     </div>
//                     <button
//                       onClick={() => onRemoveItem(item.id)}
//                       className="text-red-500 hover:text-red-700 text-lg ml-2"
//                       title="Удалить"
//                     >
//                       ❌
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//               <p className="font-medium mb-3">Итого: ₽{totalPrice}</p>

//               <button
//                 onClick={onBuy}
//                 className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 mb-2"
//               >
//                 Купить
//               </button>

//               <button
//                 onClick={onClear}
//                 className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
//               >
//                 Очистить корзину
//               </button>
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export { CartIcon };

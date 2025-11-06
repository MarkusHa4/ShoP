// import { useState } from "react";

// function ProductModal({ t_hirt, onClose }) {
//   const [showFront, setShowFront] = useState(true);

//   if (!t_hirt) return null;

//   const handleImageClick = () => {
//     setShowFront((prev) => !prev);
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
//       <div className="bg-white rounded-2xl p-6 w-full max-w-xl relative text-black">
//         {/* Кнопка закрытия */}
//         <button
//           className="absolute top-2 right-4 text-xl text-gray-600 hover:text-black"
//           onClick={onClose}
//         >
//           ✕
//         </button>

//         {/* Одна картинка, кликабельная */}
//         <div className="mb-4">
//           <img
//             src={showFront ? t_hirt.img1 : t_hirt.img2}
//             alt="product"
//             className=" px-11 mt-5 w-full h-[320px]  object-cover cursor-pointer transition-transform duration-400 "
//             onClick={handleImageClick}
//           />
//           <p className="text-sm text-center text-gray-500 mt-1">
//             Нажмите на изображение, чтобы переключить вид
//           </p>
//         </div>

//         {/* Информация о товаре */}
//         <h2 className="text-2xl font-bold mb-2">{t_hirt.name}</h2>
//         <p className="mb-2">
//           Описание: стильная футболка из натурального хлопка, подходит для
//           повседневной носки.
//         </p>
//         <p className="mb-4">
//           Цена: <strong>₽ 1500</strong>
//         </p>

//         {/* Выбор размера */}
//         <label className="block mb-2">Выберите размер:</label>
//         <select className="w-full border rounded p-2 mb-7">
//           <option>S</option>
//           <option>M</option>
//           <option>L</option>
//           <option>XL</option>
//         </select>

//         {/* Кнопка добавления в корзину */}
//         <button className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700">
//           Добавить в корзину
//         </button>
//       </div>
//     </div>
//   );
// }

// export { ProductModal };

import { useState } from "react";

function ProductModal({ t_hirt, onClose, onAddToCart }) {
  const [showFront, setShowFront] = useState(true);

  const [selectedSize, setSelectedSize] = useState("M"); // по умолчанию

  if (!t_hirt) return null;

  const handleImageClick = () => {
    setShowFront((prev) => !prev);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 overflow-y-auto">
      <div className="bg-white rounded-2xl p-4 sm:p-6 w-full max-w-7xl mx-4 sm:mx-6 lg:mx-8 relative text-black">
        {/* Кнопка закрытия */}
        <button
          className="absolute top-2 right-4 text-2xl text-gray-600 hover:text-black"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Контейнер с колонками */}
        <div className="flex flex-col md:flex-row gap-6 mt-8">
          {/* Левая колонка — изображение */}
          <div className="flex-1 flex flex-col justify-center items-center h-[300px] sm:h-[400px] md:h-[500px]">
            <img
              src={showFront ? t_hirt.img1 : t_hirt.img2}
              alt="product"
              className="max-h-full max-w-full object-contain rounded-lg cursor-pointer transition-transform duration-300"
              onClick={handleImageClick}
            />
            <p className="text-sm text-gray-500 mt-2 text-center">
              Нажмите на изображение, чтобы переключить вид
            </p>
          </div>

          {/* Правая колонка — текст и кнопки */}
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-2 text-center md:text-left">
              {t_hirt.name}
            </h2>
            <p className="mb-2 text-gray-700 text-center md:text-left">
              Описание: стильная футболка из натурального хлопка, подходит для
              повседневной носки.
            </p>
            <p className="mb-4 text-lg text-center md:text-left">
              Цена: <strong>₽ 2500</strong>
            </p>

            {/* Размер */}
            <label className="block mb-2 font-medium text-center md:text-left">
              Выберите размер:
            </label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full border rounded p-2 mb-6"
            >
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
            </select>

            {/* Кнопка */}
            <button
              className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
              onClick={() => onAddToCart(t_hirt, selectedSize)}
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { ProductModal };

// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import { Navigation } from "swiper/modules";

// const ImageSwiper = () => {
//   return (
//     <div className="w-full  mx-auto">
//       <Swiper navigation={true} modules={[Navigation]} className="rounded-xl">
//         <SwiperSlide>
//           <img
//             src="/img/img_card/boy/limonBack.jpg"
//             alt="Image 1"
//             className="w-full h-auto"
//           />
//         </SwiperSlide>
//         <SwiperSlide>
//           <img
//             src="/img/img_card/boy/limonBack.jpg"
//             alt="Image 2"
//             className="w-full h-auto"
//           />
//         </SwiperSlide>
//         <SwiperSlide>
//           <img
//             src="/img/img_card/boy/limonBack.jpg"
//             alt="Image 3"
//             className="w-full h-auto"
//           />
//         </SwiperSlide>
//       </Swiper>
//     </div>
//   );
// };

// export { ImageSwiper };

// components/ProductCarousel.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination } from "swiper/modules";

const products = [
  { id: 1, name: "#", img: "/img/fut/vudF.png" },
  { id: 2, name: "#", img: "/img/fut/vudB.png" },
  { id: 3, name: "#", img: "/img/fut/boss.png" },
  { id: 4, name: "#", img: "/img/fut/craB.png" },
  { id: 5, name: "#", img: "/img/fut/lakF.png" },
  { id: 6, name: "#", img: "/img/fut/lakB.png" },
  { id: 7, name: "#", img: "/img/fut/volB.png" },
  { id: 8, name: "#", img: "/img/fut/volF.png" },
  { id: 9, name: "#", img: "/img/fut/logF.png" },
  { id: 10, name: "#", img: "/img/fut/logB.png" },
  { id: 11, name: "#", img: "/img/fut/samB.png" },
  { id: 12, name: "#", img: "/img/fut/samF.png" },
  { id: 13, name: "#", img: "/img/fut/finB.png" },
  { id: 14, name: "#", img: "/img/fut/finF.png" },
  { id: 15, name: "#", img: "/img/fut/polF.png" },
  { id: 16, name: "#", img: "/img/fut/polB.png" },
  { id: 17, name: "#", img: "/img/fut/solF.png" },
  { id: 18, name: "#", img: "/img/fut/solB.png" },
  { id: 19, name: "#", img: "/img/fut/buda.png" },
];

const ImageSwiper = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={20}
      slidesPerView={2}
      navigation
      pagination={{ clickable: true }}
      loop={true}
      breakpoints={{
        0: { slidesPerView: 1 }, // для мобильных
        640: { slidesPerView: 2 }, // планшеты
        // 1024: { slidesPerView: 3 }, // десктопы
      }}
    >
      {products.map((product) => (
        <SwiperSlide key={product.id}>
          <div className=" shadow-md rounded-xl overflow-hidden p-2 my-7 mb-15 ">
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-auto object-cover rounded-md"
            />
            {/* <h3 className="text-center text-xl font-semibold mb-7">
              {product.name}
            </h3> */}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export { ImageSwiper };

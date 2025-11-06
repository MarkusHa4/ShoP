import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { Bord } from "./components/header/dashBord";
import { Card } from "./components/torse/cards/card";
import { ImageSwiper } from "./components/header/swiper";
import { DescriptPanel } from "./components/torse/description/descrPanele";
import { Title } from "./components/torse/cards/title";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Bord />
    <div className=" relative bg-amber-50 h-max w-auto py-10 mt-7 px-10 border-y-6">
      <ImageSwiper />
    </div>
    <Title />
    <Card />
    {/* <div className=" h-1/2 w-1/2">
      <img src="./img/bg/dragen.png" alt="" />
    </div> */}
    <DescriptPanel />
  </React.StrictMode>
);

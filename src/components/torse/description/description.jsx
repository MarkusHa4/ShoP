import { useState } from "react";

function Dec() {
  const [activ, setActiv] = useState(false);

  const pressingOpen = () => setActiv(true);
  const pressingClose = () => setActiv(false);

  return (
    <>
      <img
        className=" bg-[url('./img/bg/flawers.png')]"
        src="./img/bg/flawers.png"
        alt=""
      />
    </>
  );
}

export { Dec };

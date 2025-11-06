import { Dec } from "./description";

function DescriptPanel() {
  return (
    <>
      <div className="bg-white/90 ml-20 mr-20 my-9 h-auto rounded-md border-solid border-6 ">
        <h1 className="font-bold text-4xl text-center">история создания </h1>

        <Dec />
      </div>
      ;
    </>
  );
}

export { DescriptPanel };

import chessboard from "../assets/chessboard.gif"

export const Landing = () => {
  return (
    <div className="w-full bg-[#302e2b] py-20">
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">

            {/* Board image */}
            <div className="flex justify-center md:justify-end">
            <img
                src={chessboard}
                className="
                w-65
                sm:w-75
                md:w-90
                lg:w-115
                xl:w-115
                "
            />
            </div>

            {/* Text + CTA */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-md">
            <h1 className="
                text-3xl
                sm:text-4xl
                md:text-5xl
                xl:text-6xl
                font-bold
                text-white
                leading-tight
            ">
                Play chess online on the #2 Site!
            </h1>

            <button className="
                mt-8
                bg-[#6ba549]
                hover:bg-[#5a9440]
                transition
                text-lg
                sm:text-xl
                px-10
                py-4
                rounded-xl
                font-semibold
                text-white
                cursor-pointer
            ">
                Get Started
            </button>
            </div>

        </div>
      </div>
    </div>
  );
};


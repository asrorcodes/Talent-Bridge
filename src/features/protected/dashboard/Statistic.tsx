import statistic1 from "@/assets/icons/statistic1.png";
import statistic2 from "@/assets/icons/statistic2.png";
import statistic3 from "@/assets/icons/statistic3.png";
import Image from "next/image";
import { FaCaretUp, FaChevronCircleRight } from "react-icons/fa";
const Statistic = () => {
  return (
    <div
      className=" h-[220px] flex justify-between items-center px-10"
      style={{
        background: "linear-gradient(271.73deg, #2D8934 0%, #166727 100%)",
      }}
    >
      <div className="w-[24%]  bg-white p-5 rounded-xl">
        <div className="flex justify-between mb-5">
          <Image src={statistic1} alt="Image" />
          <span className="flex gap-2 items-center text-green-600">
            <h1>80.12%</h1>
            <FaCaretUp />
          </span>
        </div>
        <h1 className="text-xl text-gray-500 mb-3">Resume views</h1>
        <h1 className="text-4xl font-bold">124</h1>
      </div>
      <div className="w-[24%]  bg-white p-5 rounded-xl">
        <div className="flex justify-between mb-5">
          <Image src={statistic2} alt="Image" />
          <span className="flex gap-2 items-center text-yellow-500">
            <h1>80.12%</h1>
            <FaCaretUp />
          </span>
        </div>
        <h1 className="text-xl text-gray-500 mb-3">Reviews and invitations</h1>
        <h1 className="text-4xl font-bold">3 234</h1>
      </div>
      <div className="w-[24%]  bg-white p-5 rounded-xl">
        <div className="flex justify-between mb-5">
          <Image src={statistic3} alt="Image" />
          <span className="flex gap-2 items-center text-green-600">
            <h1>80.12%</h1>
            <FaCaretUp />
          </span>
        </div>
        <h1 className="text-xl text-gray-500 mb-3">Applied jobs</h1>
        <h1 className="text-4xl font-bold">14</h1>
      </div>
      <div className="w-[24%]  bg-[#07B012]  p-5 rounded-xl relative h-[175px]">
        <h1 className=" text-white text-2xl">
          Boost your career by solving <br /> Assessments
        </h1>
        <button className="flex gap-2 items-center bg-white text-[#07B012] py-2 px-5 rounded-lg absolute bottom-2 right-2">
          <span>Go to Assessments🚀</span>
          <FaChevronCircleRight />
        </button>
      </div>
    </div>
  );
};

export default Statistic;

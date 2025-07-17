// components/ProfileCard.tsx
import Image from "next/image";
import { FaEdit } from "react-icons/fa";
import { AiOutlineEye } from "react-icons/ai";
import Bro from "@/assets/icons/bro.svg";
import Medal1 from "@/assets/icons/medal1.png";
import Medal2 from "@/assets/icons/medal2.png";
import Medal3 from "@/assets/icons/medal3.png";
import Microsoft from "@/assets/icons/microsoft.png";
import { IoEyeOutline } from "react-icons/io5";


const ProfileCard: React.FC = () => {
  return (
    <div className="w-[30%]">
      <div className="p-6 rounded-xl shadow-lg border border-gray-100 bg-white w-full  mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="relative">
              <Image
                src={Bro}
                alt="Profile"
                width={56}
                height={56}
                className="rounded-full border-2 border-blue-100"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Akbarali Xasanov
              </h3>
              <p className="text-sm text-green-600 font-medium flex items-center gap-1">
                Product Designer
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-colors">
              <FaEdit className="text-lg" />
            </button>
            <button className="p-2 text-gray-400 hover:text-purple-500 hover:bg-purple-50 rounded-full transition-colors">
              <AiOutlineEye className="text-lg" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <div className="p-1 bg-amber-50 rounded-full">
              <Image
                src={Medal1}
                alt="Gold Medal"
                width={32}
                height={32}
                className="rounded-full"
              />
            </div>
            <div className="p-1 bg-slate-50 rounded-full">
              <Image
                src={Medal2}
                alt="Silver Medal"
                width={32}
                height={32}
                className="rounded-full"
              />
            </div>
            <div className="p-1 bg-rose-50 rounded-full">
              <Image
                src={Medal3}
                alt="Bronze Medal"
                width={32}
                height={32}
                className="rounded-full"
              />
            </div>
          </div>

          <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            View Profile
          </button>
        </div>
      </div>
      <div className=" rounded-xl shadow-lg p-6  bg-white">
        <h1 className="font-medium text-xl mb-3">Achievements</h1>
        <div>
          <div className="border border-gray-300 p-3 rounded-xl mb-3 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <Image src={Microsoft} alt="Image" />
              <IoEyeOutline />
            </div>
            <div>
              <h1>Microsoft</h1>
              <p>Excel Data Analyst Expert</p>
            </div>
          </div>
          <div className="border border-gray-300 p-3 rounded-xl mb-3 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <Image src={Microsoft} alt="Image" />
              <IoEyeOutline />
            </div>
            <div>
              <h1>Microsoft</h1>
              <p>Excel Data Analyst Expert</p>
            </div>
          </div>
           <div className="border border-gray-300 p-3 rounded-xl mb-3 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <Image src={Microsoft} alt="Image" />
              <IoEyeOutline />
            </div>
            <div>
              <h1>Microsoft</h1>
              <p>Excel Data Analyst Expert</p>
            </div>
          </div>
           <div className="border border-gray-300 p-3 rounded-xl mb-3 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <Image src={Microsoft} alt="Image" />
              <IoEyeOutline />
            </div>
            <div>
              <h1>Microsoft</h1>
              <p>Excel Data Analyst Expert</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;

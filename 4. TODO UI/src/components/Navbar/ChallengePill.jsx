import { FaCalendarAlt } from "react-icons/fa";

const ChallengePill = () => {
  return (
    <div className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white text-gray-900 shadow-xl border-mist-200 border-1">
      <FaCalendarAlt className="text-base" />
      <span className="text-base font-normal">
        Daily UI Challenge
      </span>
    </div>
  );
};

export default ChallengePill;

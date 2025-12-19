import { animationVariant } from "@/constants/animationVariants";
import { motion } from "framer-motion";

export const Success = () => {
  return (
    <motion.div
      initial="enter"
      animate="active"
      exit="exit"
      variants={animationVariant}
      transition={{ duration: 1 }}
      className="flex bg-gray-100 justify-center items-center min-h-screen"
    >
      <div className="flex flex-col justify-between p-8 bg-white rounded-lg">
        <div className="flex flex-col space-x-2 ">
          <div>
            <img className="w-15 h-15]" src="/pineconelogo.png" alt="" />
          </div>
          <div className="text-[#202124] text-[26px] font-semibold text-shadow-lg">
            You're All Set 🔥
          </div>
          <div className="text-lg text-[#8E8E8E]">
            We have received your submission. Thank you!
          </div>
        </div>
      </div>
    </motion.div>
  );
};

import React from "react";
import { motion, MotionConfig } from 'framer-motion';
import { Microchip } from "lucide-react";

const ServiceCard = ({ title, description, Icon = Microchip }) => {
    return (
        <motion.div 
            initial={{ boxShadow: "0px 0px #000" }}
            animate={{ boxShadow: "4px 1px #BBB" }}
            transition={{duration:0.5}}
            className="relative bg-gray-100 rounded-lg">
            {/* Number Circle */}

            {/* Title */}
            <div className="my-5 w-full  p-12" >
                <div className="flex w-full items-center gap-10">
                    
                    <motion.div
                        initial={{scale:0, opacity:0}}
                        animate={{scale:1, opacity:1}}
                        transition={{duration:0.5, type:"spring", ease:["circIn","circOut"]}}
                    >
                        <div className="max-w-24 max-h-24 w-16 h-16 rounded-full flex bg-white justify-center items-center">
                            <span className="text-xl font-bold text-gray-600">
                                 <Icon size={48} color="#1144ff" />
                            </span>
                        </div>
                    </motion.div>
                    

                    <h2 className="text-3xl font-semibold tracking-wide ">{title}</h2>
                </div>

                <hr className="my-7 bg-slate-50" />
                <div className="flex justify-between">
                    <p className="tracking-wide">
                        {description}
                    </p>
                  
                </div>

            </div>
        </motion.div>
    );
};

export default ServiceCard;

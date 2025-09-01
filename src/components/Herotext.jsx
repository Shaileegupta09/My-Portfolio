import React from 'react';
import { motion } from 'framer-motion';
import Flipwords from './Flipwords';


const Herotext = () => {
    const words = ["Secure", "Scalable", "Reliable", "Innovative", "Modern"];
    const variants = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0 },
    };

    return (
        <div className="z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text">
            {/* Desktop view */}
            <div className="flex-col hidden md:flex c-space">
                <motion.h1
                    className="text-4xl font-medium"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1 }}
                >
                    Hello, I am Shailee Gupta
                </motion.h1>
                <div className="flex flex-col items-start">
                    <motion.p
                        className="text-5xl font-medium text-neutral-300"
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.2 }}
                    >
                        A Software Developer <br /> who turns ideas into code
                    </motion.p>
                    <motion.div
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.5 }}
                    >
                        <Flipwords
                            words={words}
                            className="font-black text-white text-8xl"
                        />
                    </motion.div>
                    <motion.p
                        className="text-4xl font-medium text-neutral-300"
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.2 }}
                    >
                        Web Solutions
                    </motion.p>
                </div>
            </div>

            {/* Mobile view */}
            <div className="flex flex-col space-y-6 md:hidden">
                <motion.p
                    className="text-4xl font-medium"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 1 }}
                >
                    Hello, I am Shailee Gupta
                </motion.p>
                <div>
                    <motion.p
                        className="text-5xl font-black text-neutral-300"
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.2 }}
                    >
                        Building
                    </motion.p>
                    <motion.div
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.5 }}
                    >
                        <Flipwords
                            words={words}
                            className="font-bold text-white text-7xl"
                        />
                    </motion.div>
                    <motion.p
                        className="text-4xl font-black text-neutral-300"
                        variants={variants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 1.2 }}
                    >
                        Web Applications
                    </motion.p>
                </div>
            </div>
        </div>
    );
};

export default Herotext;

import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hoverEffect = false, ...props }) => {
    return (
        <motion.div
            className={`glass-card p-6 ${className}`}
            whileHover={hoverEffect ? { scale: 1.02, boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)" } : {}}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;

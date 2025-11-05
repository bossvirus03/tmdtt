import React from 'react'
import { motion } from 'framer-motion';

function Breadcumb() {
  return (
    <motion.div
      className='container'
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, type: 'tween' }}
    >
      <div className="h-[70px] flex items-center">
          <span className="font-light">Home {">"} </span>
          <span className="ml-2">Shop</span>
        </div>
    </motion.div>
  )
}

export default Breadcumb

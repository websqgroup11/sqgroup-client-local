import React from 'react'
import LightsVideo from './lightsVideo'
import CablesVideo from './cablesVideo'

const VideoSection = () => {
  return (
    <div className='grid lg:grid-cols-2 '>
       <div className=" border-r-2 border-orange-500">
         <CablesVideo></CablesVideo>
       </div>
       <div>
         <LightsVideo></LightsVideo>
       </div>
      
    </div>
  )
}

export default VideoSection

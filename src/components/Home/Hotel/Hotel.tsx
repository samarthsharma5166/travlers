import SectionHeader from '@/components/helper/SectionHeader'
import { hotelsData } from '@/data/data'
import React from 'react'
import HotelCard from './HotelCard'

const Hotel = () => {
  return (
    <div className='pt-20 pb-20'>
        <SectionHeader heading='Recommended Hotels'/>
        <div className='w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 items-center mt-16'>
            {/* Hotel Cards */}
            {
                hotelsData.map((item,index)=>{
                    return (
                        <div 
                        key={item.id} 
                        data-aos="fade-right" 
                        data-aos-anchor-placement="top-bottom"
                        data-aos-delay={`${index * 100}`}
                        >
                            <HotelCard hotel={item}/>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default Hotel
import React from 'react'

import { Microchip } from 'lucide-react'
import ServiceCard from './ServiceCard'
import WhatWeOffer from './Offer'


// Service item interface
interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const services : ServiceItem[] =[{
    title: "IT Management",
    description:"Bring To The Table Win-win Survival Strategies To Ensure Proactive Domination.",
    icon: "Microchip"
},{
    title: "IT Management",
    description:"Bring To The Table Win-win Survival Strategies To Ensure Proactive Domination.",
    icon:" Microchip"
}]

const ServicesGrid = () => {
    return (
        <section className='my-8'>
            <div className='grid grid-flow-col grid-cols-3 px-8 md:px-32 lg:px-64 gap-5'>
                 {
                 services.map( (_service, index) => {
                    return (
                        <div key={index}>
                            <ServiceCard title={_service.title} description={_service.description} Icon={Microchip} />
                        </div>
                    )
                })
            }
               
            </div>
    
        </section>

    )
}

export default ServicesGrid
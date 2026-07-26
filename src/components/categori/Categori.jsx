import React from 'react'
import ProductCategories from './ProductCategories'
import ShipmentMap from './ShipmentMap'
import ShipmentAlerts from './ShipmentAlerts'

const Categori = () => {
    return (
        <div className="grid grid-cols-12 gap-6 pt-5 pb-5 ">

            <div className='col-span-9 '>
                <div className="grid grid-cols-2 gap-6 ">
                    <ProductCategories />
                    <ShipmentMap />
                </div>

            </div>

            <div className="col-span-3">
                <ShipmentAlerts />
            </div>

        </div>
    )
}

export default Categori
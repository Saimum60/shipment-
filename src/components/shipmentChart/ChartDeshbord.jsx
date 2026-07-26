import React from 'react'
import StatCard from './StatCard'
import ShipmentType from './ShipmentType'
import ShipmentChart from './ShipmentChart'
import ProfitChart from './ProfitChart'





const ChartDeshbord = () => {
  return (
    <div className="grid grid-cols-12 gap-6">

  {/* Left */}
  <div className="col-span-9 space-y-6">

    <div className="grid grid-cols-3 gap-6">
      <StatCard />
      <StatCard />
      <StatCard />
    </div>

    <div className="grid grid-cols-2 gap-6">
      <ShipmentChart/>
      <ProfitChart/>
    
    </div>

  </div>

  {/* Right */}

  <div className="col-span-3">
      <ShipmentType/>
  </div>

</div>
  )
}

export default ChartDeshbord
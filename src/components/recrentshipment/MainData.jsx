import React from 'react'
import RecentShipments from './RecentShipments'
import RecentActivity from './RecentActivity'

const MainData = () => {
  return (
    <div className="grid grid-cols-12 gap-6">

  <div className="col-span-8">
    <RecentShipments />
  </div>

  <div className="col-span-4">
    <RecentActivity />
  </div>

</div>
  )
}

export default MainData
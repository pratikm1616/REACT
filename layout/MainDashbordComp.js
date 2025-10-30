import React from 'react'
import { Outlet } from 'react-router-dom'
import NavComp from '../layout/NavComp'
const MainDashboardComp = () => {
    return (
        <div>
            {/* <h2>This is main Dashboard</h2> */}
           <NavComp/>
            <hr/>
            <Outlet/>
        </div>
    )
}

export default MainDashboardComp

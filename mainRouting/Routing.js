import { createBrowserRouter } from "react-router-dom";

import ClassComp from "../component/ClassComp";
import Myparent from "../component/Myparent";
import FunctionComp from "../component/FunctionComp";
// import MainDashbordComp from "../component"
import MainDashboardComp from "../layout/MainDashbordComp";
import ListComp from "../component/ListComp";
import ClickcounterComp from "../component/ClickcounterComp";
import { Children } from "react";
import ProductDashComp from "../layout/ProductDashComp";

const router= createBrowserRouter([
    {path:"/myimages",element:<FunctionComp/>},
    {path:"/parent",element:<Myparent/>},
    {path:"/class",element:<ClassComp/>},

// {path:"/productdash",element:<ProductDashComp/>},
     //child routing
    {path:"/main",element:<MainDashboardComp/>,children:[
        {path:"productdash",element:<ProductDashComp/>},
        {path:"list",element:<ListComp/>},
        {path:"clickcount",element:<ClickcounterComp/>}
    ]}
  

]);

 

export default router;  

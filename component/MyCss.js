import React from 'react'
import './external.css'
import mybox from './myCss.module.css'

const MyCss = () => {

    let mycssprop={
        color:"green",
        fontSize:"20px",
        textAlign:"center",
        backgroundColor:"dogerblue"


        
    }
    return (
        <div>
            <h2 style={{color:"red",backgroundColor:"aqua"}}>
                This is My Css component  </h2>
<h2 style={mycssprop}>use of internal css</h2>
          
            {/* <div style={mycssprop}>use of internal css</div> */}

        {/* external css */}
            <h2 className='cls'>Use of external css</h2>
            <div className={mybox.box}>modular css</div>
        </div>
    )
}

export default MyCss

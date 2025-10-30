//import { Component } from "react"
import React, {PureComponent} from 'react'

class Mypurecomp extends PureComponent {
    render(){
         return(
            <div>
                <h2>This is my pure comp</h2>
                <p>Name :{this.props.ename}</p>
            </div>
         )
    }
   
}

export default Mypurecomp



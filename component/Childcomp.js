//import { Component } from "react"
import React, {Component} from 'react'

class Childcomp extends Component {

    //  constructor(props){
    //     super();
    //     this.state={
    //         name:"Pratik",
    //         empsal:300000
    //     }
    // }
    render(){
         return(
            <div>
                <h2>This is my Child comp</h2>
                <p>name:{this.props.name}</p>
                
            </div>
         )
    }
   
}

export default Childcomp



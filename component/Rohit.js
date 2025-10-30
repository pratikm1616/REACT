//import { Component } from "react"
import React ,{Component} from 'react'

class Rohit extends Component{

    render(){
       return <div>
        <h2>TASK 2</h2>
            <p>Name:{this.props.fname}  LastName:{this.props.lname} Contact:{this.props.contact} Gender:{this.props.gender}  Address:{this.props.address} 
                
            </p>

        </div>
    }
}
export default Rohit;

//import { Component } from "react"
import React, {Component} from 'react'
import Childcomp from './Childcomp';
import Myreactmemocomp from './Myreactmemocomp';

class Myparent extends Component {

     constructor(props){
        super();
        this.state={
            name:"Pratik",
            
        }
    }
    render(){
         return(
            <div>
                <h2>This is my parent comp</h2>
                <p>Name :{this.state.name}</p>
                <button type='button' className="btn btn-success" onClick={()=>this.setState({name:"mohite"})}>change state data</button>
                <Childcomp name={this.state.name}/>
                <hr/>
                <Myreactmemocomp name={this.state.name}/>
            </div>
         )
    }
   
}

export default Myparent



import React, { Component } from "react"
import Mypurecomp from "./Mypurecomp";

class ClassComp extends Component{

    constructor(){
        super();
        this.state={
            empname:"Pratik",
            empsal:300000
        }
    }

    changedata=()=>{
        this.setState({
            empname:"Pratik Mohite",
            empsal:this.state.empsal+3000
        })
    }

    render(){
        const{empname,empsal}=this.state
        return <div>
            <h2>This is Class Component</h2>
            <p>Name:{this.props.fname} and Post:{this.props.post}</p>
            <p>EmpName:{this.state.empname} and Empsal:{this.state.empsal}</p>
            
            <button type="button"  onClick={()=>this.changedata()}>Change Data</button>

            <Mypurecomp ename={empname}></Mypurecomp>
        </div>
    }
}

export default ClassComp;
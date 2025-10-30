import React, { Component } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';


 class ListComp extends Component {
   constructor(props){
    super(props)
    this.state={
        menues:[
            {id:1,name:"samosa",price:20},
            {id:1,name:"samosa",price:20},
            {id:1,name:"samosa",price:20},
            {id:1,name:"samosa",price:20},
            {id:1,name:"samosa",price:20},
            {id:1,name:"samosa",price:20},
            {id:1,name:"samosa",price:20},
        ]
            
    }
   }

    render() {
        return (
            <div className="container mt-4">
                <h2 className="text-primary">this is list</h2>
                <ul className="list-group">
                {
                    this.state.menues.map((val,index)=>{
                            return <li key={index} className="list-group-item d-flex justify-content-between align-items-center"            >Name:{val.name},Price:{val.price}</li>
                    })
                }
                </ul>
            </div>
        )
    }
}
export default ListComp

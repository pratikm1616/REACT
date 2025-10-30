import React,{ Component } from "react";

class MyMethod extends Component{
    greeting=(s1,s2,s3)=>{
        window.alert(`Good Morning ${s1}, ${s2}, ${s3}`);
    }
    render(){
        return <div>
            <h2>This is my method </h2>
            
            <button type="button" onClick={()=>this.greeting("Junaid" , "Chimay","Vaibhav")}> Call Greet</button>
        </div>
    }
}

export default MyMethod;
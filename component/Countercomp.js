import ract,{Component} from "react"

class Countercomps extends Component{
    constructor(){
        super();
        this.state={
            count:0
        }
    }
changedata=()=>{
    this.setState({
        count:this.state.count+1
    })
    
}

decdata=()=>{
    this.setState({
        count:this.state.count-1
    })
    
}

zero=()=>{
    this.setState({
        count:this.state.count=0
    })
}
    render(){
        return<div>
            <p>COUNT : {this.state.count}</p>
            <button type="button" onClick={()=>this.changedata()}>Increment </button>
            <button type="button" onClick={()=>this.decdata()}>Decrement </button>
            <button type="button" onClick={()=>this.zero()}>Zero </button>
        </div>
    }
}
export default Countercomps;
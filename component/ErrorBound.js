import React, { Component } from 'react'


    class ErrorBound extends Component{
        constructor(props){
            super(props);

            this.state={
                hasCon:false
            }
        }
        static getDerivedStateFromError(){
            return{
                hasCon:true
            };
        }

    componentDidCatch(error){
            console.log(error);
    }
    render(){
        if(this.state.hasCon){
            return <div>not a user</div>;
        }
        return this.props.children;
    }
    }
   
export default ErrorBound
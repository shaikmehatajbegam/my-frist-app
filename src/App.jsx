import React from 'react';
import "./App.css";
import NewComp from "./Components/NewComp.jsx";



class App extends React.Component{
  styles = {
    fontStyle :"bold",
    color:"green"
  }
  render(){
    return( 
    <div className='App'>
      <h1 style={this.styles}>Welcome</h1>
      <NewComp/>
    </div>
    );
  }
}
export default App;

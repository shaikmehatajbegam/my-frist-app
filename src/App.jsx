import React from 'react';
import "./App.css";
import NewComp from "./Components/NewComp.jsx";



class App extends React.Component{
  styles = {
    fontStyle :"bold",
    color:"tale"
  }
  render(){
    return( 
    <div className='App'>
      <h1 styles ={this.styles  }>Welcome</h1>
      <NewComp/>

    </div>
    );
  }

}

export default App;

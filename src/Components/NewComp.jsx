import React, { Component } from 'react';
import bellA from "./bellA.png";
import bellB from "./bellB.png";

class NewComp extends Component {
  constructor(props) {
    super(props);

    this.state = {
      message: "Subscribe to Simplilearn",
      sub: "Subscribe",
      imageURL: bellB,
    };
  }

  styles = {
    fontStyle: "italic",
    color: "purple"
  };

  Buttonchange = () => {
    this.setState({
      message: "Hit the bell icon to never miss an update",
      sub: "Subscribed ✅"   // <-- updated text
    });
  };

  imageChange = () => {
    this.setState({
      imageURL: bellA,
      message: "Thank you! Happy Learning 🎉"
    });
  };

  render() {
    return (
      <div className="App">
        <h3 style={this.styles}>{this.state.message}</h3>
<button onClick={this.Buttonchange}
style={{ backgroundColor: "red", color: "white"}}>
  {this.state.sub}</button>
        <p />
        <img
          style={{ width: "30px", height: "30px", cursor: "pointer" }}
          src={this.state.imageURL}
          onClick={this.imageChange}
          alt="bell icon"
        />
      </div>
    );
  }
}

export default NewComp;

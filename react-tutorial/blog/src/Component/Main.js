
import {CommonContext} from './CommonContext'
import React from "react";
class App extends React.Component{
  
  
  render() {

    return (
      <div className="App">
       <CommonContext.Consumer value={this.state}>
       {
        ({color})=>(
            <h1 style={{background:color}}>Hello, this is main page</h1>
        )
       }
       </CommonContext.Consumer>
      </div>
    );
  }
}
export default App;

import {CommonContext} from './CommonContext'
import React from "react";
class Header extends React.Component{
  
  
  render() {

    return (
      <div className="App">
       <CommonContext.Consumer value={this.state}>
       {
        ({color})=>(
            <h1 style={{background:color}}>Hello, this is Header page</h1>
        )
       }
       </CommonContext.Consumer>
      </div>
    );
  }
}
export default Header;
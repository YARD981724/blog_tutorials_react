
import {CommonContext} from './CommonContext'
import React from "react";
class Footer extends React.Component{
  
  
  render() {

    return (
      <div className="App">
       <CommonContext.Consumer value={this.state}>
       {
        ({color})=>(
            <h1 className='footer' style={{background:color}}>Hello, this is Footer page</h1>
        )
       }
       </CommonContext.Consumer>
      </div>
    );
  }
}
export default Footer;
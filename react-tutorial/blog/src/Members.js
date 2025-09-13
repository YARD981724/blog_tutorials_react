// function Members(props){
//     return(
//         <div>
//           <h1>Members Component</h1>
//           {/* <button onClick={()=>props.data() }>call data function</button> */}
//           <button onClick={props.data}>Members</button>
//         </div>
//     )
// }
// export default Members;  

// 3:15 

// import React from "react";
// class Members extends React.Component{
//   constructor(){
//     super()
//     this.state={
//       email:"ashokrd@gmail.com"
//     }
//     console.log(this.props)
//   }
//   render(){
//     console.warn("Render method", this.props)
//     return(
//       <div>
//         <h1>render function in React.js</h1>
//         <button onClick={()=>this.setState({email:'adityanath@gamil.com'})}>update email address</button>
//       </div>
//     )
//   }
// }
// export default Members;

// function Members(){
//   return(
//     <div className="App">
//       <h1>Component did mount Life Cycle</h1>
//     </div>
//   )
// }
// export default Members;
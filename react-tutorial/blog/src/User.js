// import React from "react";

import { Name } from "ajv";
import { Button } from "react-bootstrap";

// function User (){
//   // return React.createElement('div', null, "Hello world", React.createElement("h1", null, "Jai shree Ram"));

// }

// export default User;

// function User(){
//   return(
//     <div>
//      <h1>Hello world</h1>
//     </div>
//   )
// }
// export default User;

// function User(){

//   let data='Maharishi';
//   function updateData(){
//     data = "University"
//     alert(data)
//   }

//   return(
//     <div className='App'>
//       <h1>Hello Maharishi university of information</h1>
//     <button onClick={updateData}>Click me!</button>
//     </div>
//   );
// }

// import {userState} from 'react';
// import './App.css';

// function User(){
//   const [data, setData]=userState(0)
//   function updateData(){
//     setData(data+1);
//   }
//   console.warn("______________");
//   return(
//     <div className='App'>
//       <h1>{data}</h1>
//       <button onClick={updateData}>Click me</button>
//     </div>
//   );
// }

// import './App.css'
// function User(){
//   return(
//     <div className="App">
//       <button>Click me</button>
//     </div>
//   )
// }

// CLASS IN REACT JS TUTORIAL BY ANIL SIDHU

// import './App.css';
// import React, {Component} from 'react'

// class User extends Component(){
//   render() {
//     return (
//       <div>
//         Hello
//       </div>
//     );
//   }
// }
// export default User;

// useEffect with specific state and props

// import React, { useEffect, useState } from 'react';
// function App(props){

//   useEffect(()=>{
//     alert("Count. is " + props.count)
//     console.warn("UseEffect");

//   }, [props.count, props.data])

//     return(
//         <div className='App'>
//             <h1>count props:  {props.count}</h1>
//             <h1>data props:  {props.data}</h1>

//         </div>
//     )
// }
// export default App;

// 4:26 in React js
// after 5:21
// function User(props){
//     return(
//         <div className="App">
//             {/* <h1>User Component</h1> */}
//             <span>{props.data.name}</span>
//             <span>{props.data.email}</span>
//             <span>{props.data.contact}</span>
//             <button>Hello {props.data.address}</button>
//         </div>
//     )
// }
// export default User;
// function User(){
//     return(
//         <>
//             <h1>Hello world</h1>
//             <h1>Hello world</h1>
//         </>
//     )
// }
// export default User
// // 5:36

// Lifting up
// function User(props){
//     return(
//         <div>
//             {/* <h2>User Component or </h2> */}
//             <h2>user Name: {props.name} </h2>
//             <Button>Click me!</Button>
//         </div>
//     )
// }
// export default User;

// // Lifting down
// function User(props){
//     const data={email:"ashokrd@gmail.com", name:"Ashokrd", From:"Maharishi university of information technology Lucknow"}
//     return(
//         <div>
//             <h1>Hello</h1>
//             <Button onClick={()=>props.alert(data)}>Click me!</Button>
//         </div>
//     )
// }
// export default User;

// function User(props){
//     const data={email:"ashokrd@gmail.com", name:"Ashokrd", From:"Maharishi university of information technology Lucknow"}
//     return(
//         <>
//             <h1>Hello</h1>
//             <Button onClick={()=>props.alert(data)}>Click me!</Button>
//         </>
//     )
// }
// export default User;

// Pure component what is the pure component

// import React,{PureComponent} from "react";
// class User extends React.Component {

//     render() {
//        console.warn("User component check-rendering");

//         return (
//             <div>
//                 <h1>User Component {this.props.count}</h1>
//             </div>
//         );
//     }
// }
// export default User;
// 06:07 minute
// 6:26
// import React, {forwardRef} from "react";
// function User(props, ref){
//     return(
//         <div>
//             <h1>forwardRef in React js</h1>
//             <input type="text" ref={ref}/>
//         </div>
//     )
// }
// export default forwardRef(User);

// 7:33 minutes
// import { withRouter } from 'react-router-dom';

// function User(prop) {
//   console.warn(prop.match.params.id);

//   return (
//     <div>
//       <h1>User Component or Hi this is user no {prop.match.params.id}</h1>
//       <h1>User Component or Hi this is user no {prop.match.params.name}</h1>
//     </div>
//   );
// }
// export default withRouter(User)

// 9:02 minutes
// import React, {useEffect, useRef} from "react";
// function User(props) {
//     const lastVal=useRef();
//     useEffect(() =>{
//         lastVal.current=props.count
//     })
//     const previousProps=lastVal.current
//   return (
//     <div>
//       {/* <h1>Previous Props with Hooks with User Component {props.count}</h1> */}
//       {/* <h1>Current Val {props.count}</h1>
//       <h2>previous val {previousProps}</h2> */}
//       <h1>Difference {props.count-previousProps}</h1>
//     </div>
//   );
// }
// export default User;

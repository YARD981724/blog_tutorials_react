// import logo from './logo.svg';
// import { render } from '@testing-library/react';
// import User from './User.js';

import { useState, useEffect } from "react";
import "./App.css";
import "./style.css";
import { Alert, Button, Tab, Table } from "react-bootstrap";
// import { upload } from "@testing-library/user-event/dist/upload";
import User from "./User";
// import style from './custom.module.css'
// import User from './User';
// import { useState, useMemo, useRef } from 'react';
// import User from './User';

// let data="Ashok RD";
// function App() {

//     function apple(){
//         data="Makhan"
//         alert(data)
//     }

//     return(
//      <div className='App'>
//          {/* <h1>{data}</h1> */}
//          {/* <button onClick={apple}>Click me</button> */}
//          {/* <button onClick={()=>apple()} >Click me</button> */}
//      </div>
//     );

// }
// 1:04 hours
// function App(){
//     let data = "ASHOK";
//     function updatteData(){
//       data = "Ashokrd"
//       alert(data)
//     }
//     return(
//         <div>
//             <h1>State in React</h1>
//             <button onClick={updatteData}>Click me</button>
//         </div>
//     )
// }

// import React, {Component} from 'react';
// class App extends Component{
//     constructor(){
//         super();
//         this.state={
//             data:"Maharishi university of information technology Lucknow"
//         }
//     }
//     render() {
//         return (
//             <div>
//                <h1>{this.state.data}</h1>
//             </div>
//         );
//     }
// }

// import React, {Component} from 'react';

// class App extends Component{
//     constructor(){
//         super();
//         this.state={
//             // data:"Maharishi ji"
//             data:0
//         }
//     }
//     apple(){
//         // alert("Apple from ");
//         this.setState({data:this.state.data+1})
//     }
//        render() {
//             return (
//                 <div className='App'>
//                     <h1>{this.state.data}</h1>
//                     <button onClick={() =>this.apple()}>Click me</button>
//                 </div>
//             );
//         }

// }

// export default App;

// what are props
// import Student from './student';
// import React,{useState} from 'react';
// function App() {
//     const [name, setName]=useState("aditya_rd from muit")
//     return(
//         <div className='App'>
//             <h1>Props in react :</h1>
//             <Student name={name}/>
//             <button onClick={()=>{setName('ashok_rd')}}>update name</button>
//          {/* <Student name={'ashok_rd'} email='ashokrd@gamil.com' other={{address:'Lucknow', mobile:'9817245269'}} />
//         <Student name={'Maharishi university'} email='maharishi@gamil.com' other={{address:'Lucknow', mobile:'9817245269'}}/>
//         <Student name='Aditya RD' email='aditya@gamil.com' other={{address:'Lucknow', mobile:'9817245269'}}/>
//         <Student name='Makhan lal yadav' email='ashokrd@gamil.com' other={{address:'Lucknow', mobile:'9817245269'}}/> */}
//         </div>

//     )
// }

// import Student from './student';
// import React from 'react'

// class App extends React.Component{
//     constructor(){
//         super();
//         this.state ={
//             name:"ashokrd"
//         }
//     }
// render(){
//     return(
//         <div className='App'>
// <h1>Hello world from muit</h1>
//         <Student name={this.state.name} email="ashokrd@gmail.com" />
//         {/* <Student name="Maharishi from shrawasti" email="maharishi@gmail.com" />
//         <Student name="anil from shrawasti" email="anil@gmail.com" /> */}
//         <button onClick={()=>this.setState({name:"aditya_rd"})}>update name</button>
//         </div>

//     );
// }
// }
// export default App;

// import React,{useState} from 'react';
// function App(){
//     const [data, setData]=useState(null)
//     const [print, setPrint]=useState(false)
//     function getData(val){
//         console.log(val.target.value)
//         setData(val.target.value);
//     }
//   return(
//     <div className='App'>
//     {print?
//         <h1>{data}</h1>
//         :null
//     }

//     <input type='text' placeholder='First name' required onChange={getData}/>
//     <br/>
//     <input type='text' placeholder='Second name' required/>
//     <br/>
//     <button onClick={() => setPrint(true)}>Submit</button>

//     </div>

//   )
// }
// export default App;
// import React,{useState} from 'react';
// function App() {
//     const[status, setStatus]=React.useState(true)
//     return(
//         <div className='App'>
//         {
//             status ? <h1>Hello Maharishi university</h1>:null
//         }
// {/* <h1>Hello maharishi</h1> */}
// {/* <button onClick={()=>setStatus(false)}>Hide</button>
// <button onClick={()=>setStatus(true)}>Show</button> */}
// <button onClick={()=>setStatus(!status)}>Toggle</button>
//         </div>
//     )
// }
// export default App;

// form in react.js tutorial by anil SIDHU
// import React,{useState} from 'react';
// function App() {
//     const[name, setName]=useState("");
//     const[tnc, setTnc]=useState(false);
//     const[interest, setInterest]=useState("");
//     function getFormData(e){
//         console.log(name, tnc, interest)
//         e.preventDefault()
//     }
//     return(
//     <div className='App'>
//         {/* <h1>Jai ho Prabhu Bhole Nath Baba</h1> */}
//        <form onSubmit={getFormData}>

//        <h1>Handle form in React.js</h1>
//         <input type='text' placeholder='Enter name' required onChange={(e)=>setName(e.target.value)}/>
//         <br/> <br/>
//         <select onChange={(e)=>setInterest(e.target.checked)}>
//             <option >--Select option--</option>
//             <option>aditya_rd</option>
//             <option>ashok_rd</option>
//             <option>Maharishi</option>
//         </select>
//         <br/> <br/>
//         <input type='checkbox' required onCanPlay={(e)=>setTnc(e.target.value)}/> <span>Accept Terms and condition</span>
//         <br/><br/>
//         <button type='submit'>Submit</button>
//        </form>
//     </div>
//     )
// }
// export default App;

// if else condition or else-if
// import Commerce from './commerce';
// function App(){
//     return(
//         <div className=''>
//             {/* <p>Hello world from muit</p> */}
//           <Commerce/>
//         </div>

//     );
// }
// export default App;
// import Ram from './Ram';
// import Profile from './Profile'
// import Members from './Members';
// function App(){
//     function getData(){
//         alert("Hello from application");
//     }
//     return(
//         <div className='App'>
//             <h1>Hello world from muit</h1>
//             <Profile data={getData}/>
//             <Profile data={getData}/>
//             <Profile data={getData}/>
//             <Profile data={getData}/>
//             <Profile data={getData}/>
//             <div style={{float:'right'}}>
//                 <Members data={getData} />
//             </div>
//         </div>
//     )
// }
// export default App;

// Life Cycle Method in React.js
// import React from 'react';
// class App extends React.Component{
//     constructor(){
//         super()
//      this.state={
//         data:"ashok_rd"
//      }
//     }
//     render(){
//         return(
//             <div className='App'>
//                <h1>Hello world</h1>
//             </div>
//         )
//     }
// }
// export default App;
// import Members from './Members';
// import React from 'react';
// function App() {
//     const[name, setName]=React.useState("Anil");
//     return(
//         <div className='App'>
//             <h1>Rendor method in React</h1>
//             <Members name={name}/>
//             <button onClick={()=>setName("ashok_rd")}>update name</button>
//         </div>
//     )
// }
// export default App;
//  import Members from './Members';
// function App(){
//     return(

//         <div className='App'>
//             <h1>User Component</h1>
//             <Members/>
//         </div>

//     )
// }
// export default App;

// import React from 'react';
// class App extends React.Component{
//     constructor(){
//         super();
//         this.state={
//             name:'ashokrd'
//         }
//         // console.warn("constructor")
//     }
//     componentDidMount(){
//         console.warn("Component did mount");

//     }
// render(){
//     console.warn("render")
//     return(

//         <div className='App'>
//             <h1>Component did mount {this.state.name} </h1>
//             <button onClick={()=>{this.setState({name:'Ram'})}}>update name</button>

//         </div>
//     )
// }
// }
// export default App;

// import React from 'react';
// class App extends React.Component{
//     constructor(){
//         super();
//         console.warn("constructor");
//         this.state={
//             // name:"ashokrd"
//             count:0
//         }
//     }
//     componentDidMount(preProps, preState, snapshot){
//         // console.warn("componentDidMount", preProps);
//         console.warn("ComponentDidMount", preState.count, this.state.count);
//         if (preState.count===this.state.count) {
//             alert("data is already same")
//         }

//     }
//    render(){
//     console.warn("render");
//     return(
//         <div className='App'>
//             <h1>Component Did update {this.state.count}</h1>
//             {/* <button onClick={()=>{this.setState({count:this.state.count+1})}}>update name</button> */}
//             <button onClick={()=>{this.setState({count:1})}}>update state</button>
//         </div>
//     );
//    }
// }
// export default App;

// 3:40 Timing hours end
// import './App.css';
// ShouldComponentUpdate
// import React from 'react';
// class App extends React.Component{
//     constructor(){
//         super();
//         this.state={
//             count:1
//         }
//     }
//     shouldComponentUpdate(){
//         console.warn("ShouldComponentUpdate", this.state.count);
//         if (this.state.count>5 && this.state.count<10) {
//             return true
//         }

//     }
//     render() {
//         return (
//             <div className='App'>
//                 <h1>Should Component Update {this.state.count}</h1>
//                 <button onClick={() =>{this.setState({count:this.state.count+1})}}>Update Counter</button>
//             </div>
//         );
//     }
// }
// export default App;

// ComponentWillUnmount
// import Student from './student';
// class App extends React.Component{
//     constructor(){
//         super();
//         this.state={
//             show:true
//         }
//     }
//     render() {
//         return (
//             <div className='App'>
//               {
//                 this.state.show ? <Student/> : <h1>Child Component remove</h1>
//               }
//                 <button onClick={() =>this.setState({show:!this.state.show})}>Toggle Child Component</button>
//             </div>
//         );
//     }
// }
// export default App;
// App js four hours 4:00

// Hooks in React.js
// import React, { useState } from 'react';
// function App() {
//     const [data, setData]=useState("AshokRd");
//     return(
//         <div className='App'>
//             <h1>{data} Hooks in React.js</h1>
//             <button onClick={()=>setData("Maharishi")}>Update Data</button>
//         </div>
//     )
// }
// export default App;

// useEffect in React Js
// what is effect
// How to use useEffect
// Example of useEffect
// import React, {useEffect, useState} from 'react';
// function App() {
//     const [count, setCount]=useState(0)
//         useEffect(()=>{
//         console.warn("useEffect");

//     })
//     return(
//         <div className='App'>
//             <h1>useEffect in React Js {count}</h1>
//             <button onClick={()=>setCount(1)}>Update Counter</button>
//         </div>
//     )
// }
// export default App;

// useEffect with specific state and props

// import React, { useEffect, useState } from 'react';
// function App(){
//         const [data, setData]=useState(10);
//         const [count, setCount]=useState(100);
//     useEffect(()=>{
//         console.log("useEffect called data");

//     }, [data])
//     useEffect(()=>{
//         alert("count is " +count)
//         console.log("useEffect called count");

//     }, [count])
//     return(
//         <div className='App'>
//             <h1>Update Count:  {count}</h1>
//             <h1>Update data:  {data}</h1>
//             <button onClick={()=>setCount(count+1)}>update count</button>
//             <button onClick={()=>setData(data+1)}>update Data</button>
//         </div>
//     )
// }
// export default App;

// useEffect with specific state and props

// import React, { useEffect, useState } from 'react';
// import User from './User'
// function App(){
//         const [data, setData]=useState(10);
//         const [count, setCount]=useState(100);

//     return(
//         <div className='App'>
//             {/* <h1>Update Count:  {count}</h1>
//             <h1>Update data:  {data}</h1> */}
//             <User count={count} data={data}/>
//             <button onClick={()=>setCount(count+1)}>update count</button>
//             <button onClick={()=>setData(data+1)}>update Data</button>
//         </div>
//     )
// }
// export default App;
// 4:26

// Style type in React js

// import react from 'react';
// import './style.css'
// import style from './custom.module.css'
// import {Button} from 'react-bootstrap'
// function App(){
//     return(
//         <div className='App'>
//             <h1 className='primary'>Style first in React js</h1>
//             <h1 style={{color: 'red', backgroundColor:'black'}}>Style 2 in React js</h1>
//             <h1 className={style.success}>Style third in React js</h1>
//             <button>Click me!</button>
//         </div>
//     );
// }
// export default App;

// Bootstrap in React js tutorial
// import react from 'react'
// import './style.css'
// // import { Button } from 'bootstrap';
// import { Button } from 'react-bootstrap';
// function App(){
//     return(
//         <div className='App'>
//             <h1>Style Install bootstrap in React JS</h1>
//             <Button onClick={() => alert("Hello world")}>Click me!</Button>
//             <Button variant="primary">Primary</Button>
//       <Button variant="secondary">Secondary</Button>
//       <Button variant="success">Success</Button>
//       <Button variant="warning">Warning</Button>
//       <Button variant="danger">Danger</Button>
//       <Button variant="info">Info</Button>
//       <Button variant="light">Light</Button>
//       <Button variant="dark">Dark</Button>
//       <Button variant="link">Link</Button>

//         </div>
//     )
// }
// export default App;

// Alert in react JS
// function App(){
//     return(
//         <div className='App'>

//                 {[
//         'primary',
//         'secondary',
//         'success',
//         'danger',
//         'warning',
//         'info',
//         'light',
//         'dark',
//       ].map((variant) => (
//         <Alert key={variant} variant={variant}>
//           This is a {variant} alert—check it out!
//         </Alert>
//       ))}

//         </div>
//     )
// }
// export default App;

// function App(){
//     return(
//         <div className='App'>
//             <h1>Hello, Install Bootstrap</h1>
//             {
//                 <Alert variant='warning'>
//                     this is a Warning alert—check it out!
//                 </Alert>
//             }
//         </div>
//     )
// }
// export default App;

// Handle Array with the List
// make an array
//  Why use amp function, not for loop
// make list with an array.
// Make list with teh an array of object
// Interview Question
// function App(){
//     const student=['Anil', 'Ashok RD', 'Aditya', 'Peter'];
//     // map looping
//     // student.map((item) =>{
//     //     console.log("My name is: ", item);

//     // })
//     // for(let i=0; i<student.length; i++){
//     //     console.log("In for loop my name is: ", student[i])
//     // }
//     return(
//         <div className='App'>
//             <h1>Handle Array with List</h1>
//             {
//                 student.map((data) =>
//                     <h1>{data}</h1>
//                 )
//             }
//             {
//                 // its a bad
//             for(let i=0; i<student.length; i++)
//             {
//                 <h1>{student[i]}</h1>
//             }
//             }

//         </div>
//     )
// }
// export default App;

// function App(){
//     // const students=['ram', 'shyam', 'Maharishi', 'university', 'ashokrd@gmail.com']
//     const students=[
//         {name:"Ashok RD", email:"ashokrd@gmail.com", contact:9817245269},
//         {name:"Aditya RD", email:"adityard@gmail.com", contact:9817245269},
//         {name:"Aditya RD", email:"adityard@gmail.com", contact:9817245269},
//         {name:"Aditya RD", email:"adityard@gmail.com", contact:9817245269},
//     ]
//     return(
//         <div className='App'>
//             <h1>Handle Array with list</h1>
//             <table border={"1"}>

//               <tr border="1">
//               <td>Name</td>
//                 <td>Email</td>
//                 <td>Contact</td>
//               </tr>
//             {
//                 students.map((data)=>
//                 <tr border="1">
//                 <td>{data.name}</td>
//                 <td>{data.email}</td>
//                 <td>{data.contact}</td>
//                 </tr>
//                 )
//             }
//             </table>
//         </div>
//     )
// }
// export default App;

// List with Bootstrap and Unique Key
// function App(){
//     const users=[
//         {name: 'Anil', email: 'anil@gmail.com', contact:981724},
//         {name: 'Aditya', email: 'anil@gmail.com', contact:981724},
//         {name: 'Ashok', email: 'anil@gmail.com', contact:93196387},
//         {name: 'Makhan', email: 'anil@gmail.com', contact:981724},
//         {name: 'Mahi', email: 'anil@gmail.com', contact:857486},
//         {name: 'University', email: 'anil@gmail.com', contact:727514},
//     ]
//     return(
//         <div className='App'>
//             <h1>List with Bootstrap Table</h1>
//             <Table striped variant='dark'>
//             <tbody >
//             <tr>
//                 <td>Name</td>
//                 <td>Email</td>
//                 <td>Contact</td>
//             </tr>
//             {
//                 users.map((item, i) =>
//                   //  item.contact === '727514'?
//                     <tr key={i}>
//                     <td>{item.name}</td>
//                     <td>{item.email}</td>
//                     <td>{item.contact}</td>
//                 </tr> //:null
//                 )
//             }
//             </tbody>
//             </Table>
//         </div>
//     )
// }
// export default App;
// // 5:05 minute

// Nested LIST WITH THE NESTED ARRAY

// function App(){
//     const user = [
//         {name: 'Ashok', email: 'ashokrd@gamil.com', address:[
//             {Hn:10, city:'Noida', country:'India'},
//             {Hn:14, city:'Delhi', country:'India'},
//             {Hn:20, city:'Lucknow', country:'India'},
//             {Hn:40, city:'Chandigarh', country:'India'},
//             {Hn:15, city:'Bahadurgarh', country:'India'},
//         ]},
//         {name: 'Ram', email: 'Ram@gamil.com', address:[
//             {Hn:10, city:'Noida', country:'India'},
//             {Hn:14, city:'Delhi', country:'India'},
//             {Hn:20, city:'Lucknow', country:'India'},
//             {Hn:40, city:'Chandigarh', country:'India'},
//             {Hn:15, city:'Bahadurgarh', country:'India'},
//         ]},
//         {name: 'maharishi', email: 'maharishi@gamil.com', address:[
//             {Hn:10, city:'Noida', country:'India'},
//             {Hn:14, city:'Delhi', country:'India'},
//             {Hn:20, city:'Lucknow', country:'India'},
//             {Hn:40, city:'Chandigarh', country:'India'},
//             {Hn:15, city:'Gurgaon', country:'India'},
//         ]},
//         {name: 'Aditya', email: 'aditya@gamil.com', address:[
//             {Hn:10, city:'Noida', country:'India'},
//             {Hn:14, city:'Delhi', country:'India'},
//             {Hn:20, city:'Lucknow', country:'India'},
//             {Hn:40, city:'Chandigarh', country:'India'},
//             {Hn:15, city:'Bahadurgarh', country:'India'},
//         ]},
//     ]
//     return(
//         <div className='App'>
//             <h1>Nested list with nested Array</h1>
//             <Table  variant='dark' striped>
//                 <tbody>
//                     <tr>
//                         <td>Sn.</td>
//                         <td>Name</td>
//                         <td>Email</td>
//                         <td>Address</td>
//                     </tr>

//                 {
//                     user.map((item,i)=>
//                     <tr key={i}>
//                         <td>{i+1}</td>
//                         <td>{item.name}</td>
//                         <td>{item.email}</td>

//                         <td>

//                         <Table striped variant='dark'>
//                         <tr striped variant="dark">
//                             <td>House No.</td>
//                             <td>City</td>
//                             <td>Country</td>
//                         </tr>
//                         <tbody>{

//                             item.address.map((data) =>

//                             <tr>
//                                 <td>{data.Hn}</td>
//                                 <td>{data.city}</td>
//                                 <td>{data.country}</td>
//                             </tr>
//                             )
//                         }
//                         </tbody>
//                         </Table>
//                         </td>

//                     </tr>
//                     )
//                 }
//                 </tbody>

//             </Table>
//         </div>
//     )
// }
// export default App;

// Reuse Component
// make a component
// Make a list from the array
// user component inside map function
// Interview Question
// function App(){
//     const users = [
//         {name:'Maharishi', email:'maharishi@gamil.com', contact:78546935},
//         {name:'Aditya', email:'aditya@gamil.com', contact:74845869},
//         {name:'Rajshree', email:'maharishi@gamil.com', contact:52587598},
//         {name:'Mahakal', email:'maharishi@gamil.com', contact:74847568},
//     ]
//     return(
//         <div className='App'>
//             <h1>Reuse Component with List</h1>
//             {/* <User/> */}
//             {
//                 users.map((item, i) =>
//                 <User data={item}/>,
//                     {/* <h1>
//                         {item.name}
//                     </h1> */}
//                 )
//             }
//         </div>
//     )
// }
// export default App;

// React Fragment
// What is React Fragment?
// How to use it?
// Use it with child component
// Interview Question

// import React, { Fragment } from 'react';
// import User from './User';
// function App(){
//     return(
// <div className='App'>
//     <h1>React fragment in React.js</h1>
//     <h1>React fragment in React.js</h1>
//     <h1>React fragment in React.js</h1>
// </div>
// or
// <React.Fragment >
//     <h1>Hello world</h1>
//     <h1>Hello world</h1>
//     <h1>Hello world</h1>
// </React.Fragment>
// or
// <Fragment >
// <h1>Hello World, From maharishi university of information technology Lucknow, fragment</h1>
// <h1>Hello World, From maharishi university of information technology Lucknow fragment</h1>
// <h1>Hello World, From maharishi university of information technology Lucknow fragment</h1>
// </Fragment>
//         <div className='App'>
//             <h1>React Fragment</h1>
//             <table>
//                 <tbody>
//                     <tr>
//                         <User/>
//                     </tr>
//                 </tbody>
//             </table>
//         </div>
//     )
// }
// export default App;
// 5:36

// function App(){
//     let data ="Ashok RD"
//     return(
//         <div className='App'>
//             <h1>Lifting State Up</h1>
//             <User name={data}/>
//         </div>
//     )
// }
// export default App;

// function App(){
//     function parentAlert(data){
//         console.log(data);
//         alert(data.name)
//     }
//     return(
//         <div className='App'>
//             <h1>Lifting state Up</h1>
//             <User alert={parentAlert}/>
//         </div>
//     )
// }
// export default App;

// Pure Component
// What is pure component
// how to use the pure component?
// pure component example with state
// pure component example with props?
// interview Question
// import React from 'react';
// class App extends React.Component{
//     constructor(){
//         super();
//         this.state={
//             count:1
//         }
//     }
//     render(){
//         console.warn("check-rerendering");

//         return(
//             <div className='App'>
//                 <h1>Pure component in React.js {this.state.count}</h1>
//              {/* <Button onClick={()=>this.setState({count:this.state.count+1})}>update count</Button> or */}
//                 <Button onClick={()=>this.setState({count:this.state.count+1})}>update count</Button>
//                 <User/>
//             </div>
//         )
//     }
// }
// export default App;
// useMemo HOOK IN React js
// why we use useMemo Hooks
// Apply useMemo?
// Interview Question
// function App(){
//     const [count, setCount]=useState(0);
//     const [item, setItem]=useState(10);

//     // function multiCount()
//     const multiCountMemo=useMemo(function multiCount()
//     {
//         console.warn("multicount");

//         return count*5
//     }, [count])
//     return(
//         <div className='App'>
//             <h1>useMemo in React js</h1>
//             <h2>Count: {count}</h2>
//             <h2>Item: {item}</h2>
//             <h2>{multiCountMemo}</h2>
//             <Button onClick={()=>setCount(count+1)}>Update Count</Button>
//             <Button onClick={()=>setItem(item*10)}>Update Item</Button>
//         </div>
//     )
// }
// export default App;
// // 6:7 minute

// Ref in React js
// why use Ref
// mAKE cLASS cOMPONENT
// Ref use with example
// Interview question

// import React, {createRef} from 'react';
// class App extends React.Component{
//     constructor(){
//         super();
//         this.inputRef=createRef();
//     }
//     componentDidMount(){
//         // console.warn(this.inputRef);

//     }
//     getValue(){
//         console.warn(this.inputRef.current.value);
//         this.inputRef.current.style.color = "red"
//         this.inputRef.current.style.backgroundColor = "red"
//         this.inputRef.current.style.fontSize = "10px"

//     }
//   render() {
//     return (
//         <div className='App'>
//             <h1>Ref in React.js</h1>
//             <input type='text' placeholder='TEXT'ref={this.inputRef}/>
//             <Button onClick={()=>this.getValue()}>Check Ref</Button>
//         </div>
//     );
//   }
// }
// export default App;

// useRef in React.js
// Why use useRef
// Ref use with example
// Focus, color, value, etc, handle with useRef
// Interview Question
// import React, {useRef} from 'react';
// function App(){
//     let inputRef=useRef(null)
//     function handleInput(){
//         console.warn("function call");
//         // inputRef.current.value="1000"
//         // inputRef.current.focus();
//         inputRef.current.style.color = "red"
//         inputRef.current.style.display = "none"
//     }
//     return(
//         <div className='App'>
//             <h1>Hello useRef in React js</h1>
//             <input type='text'placeholder='Hello'ref={inputRef}/>
//             <button onClick={handleInput}>Click me!</button>
//         </div>
//     )
// }
// export default App;

// forwardRef in React.js
// Why use forwardRef
// Make Child COMPONENT
// PASS rEF WITH PROPS and use it.
// Interview Question

// 6:26
// import React, {useRef} from 'react';
// function App(){
//     let inputRef=useRef(null);
//     function updateInput(){
//         inputRef.current.value = "1000"
//         inputRef.current.style.color = "red"
//         // inputRef.current.focus();
//     }
//     return(
//         <div className='App'>
//             <h1>ForwardRef in React js</h1>
//             <User ref={inputRef}/>
//             <button onClick={updateInput}>Update inputBox</button>
//         </div>
//     )
// }
// export default App;

// Controlled component
// What is controlled component?
// Make Component
// Example of controlled Component
// interview Question

// import React,{useState} from 'react';
// function App(){
//     let [val, setVal]=useState("")
//     let [item, setItem]=useState("")
//     return(
//         <div className='App'>
//             <h1>Controlled Component</h1>
//             <input type='text' value={val} defaultValue="10140" onChange={(e) =>setVal(e.target.value)}/>
//             {/* <input type='text' value={item} onChange={(e) =>setItem(e.target.value)}/> */}
//             <h3>Value {val}</h3>
//         </div>
//     )
// }
// export default App;

// Uncontrolled Component
// What is the uncontrolled component
// Make Component
// Example of Uncontrolled
// Interview question
// import React, {useRef} from 'react';
// function App(){
//     let inputRef=useRef(null)
//     let inputRef2=useRef(null)
//    function submitForm(e){
//     e.preventDefault();
//     console.warn("INPUT FIELD ONE VALUE: ", inputRef.current.value);
//     console.warn("INPUT FIELD second VALUE: ", inputRef2.current.value);
//     let input3=document.getElementById("input3").value
//     console.warn("INPUT FIELD three VALUE: ", input3);
//     }
//     return(
//         <div className='App'>
//             <h1>Uncontrolled Component</h1>
//             <form onSubmit={submitForm}>
//             <input type='text' ref={inputRef}/><br></br> <br></br>
//             <input type='text' ref={inputRef2}/><br></br><br></br>
//             <input id='input3' type='text'/><br></br><br></br>
//             <button>Submit</button>
//             </form>
//         </div>
//     )
// }
// export default App;

// Simple HOC
// what is HOC(High order component)
// Make 2 Component
// Example of HOC.
//Interview Question

// function App(){
//  return(
//          <div className='App'>
//          <h1>High Order Component</h1>
//         {/* <Counter/>
//         <Counter/> */}
//         <HOCRed cmp={Counter}/>
//         <HOCGreen cmp={Counter}/>
//         <HOCBlue cmp={Counter}/>
//         </div>
//         );
// }
// function HOCRed(props){
//         return <h2 style={{backgroundColor:'red', width:100, color:'white'}}>Red<props.cmp/></h2>
// }
// function HOCGreen(props){
//         return <h2 style={{backgroundColor:'GREEN', width:100, color:'white'}}>Green<props.cmp/></h2>
// }

// function HOCBlue(props){
//         return <h2 style={{backgroundColor:'blue', width:100}}>Blue<props.cmp/></h2>
// }
// function Counter(){
//         const [count, setCount]=useState(0)
//         return <div>
//                 <h3>{count}</h3>
//                 <button onClick={()=>setCount(count+1)}>Update</button>
//         </div>
// }
// export default App;

// Routing setup
// What is Routing
//Install Route Package
// Make page
// Interview Question
// import {BrowserRouter as Router,Link,Route } from 'react-router-dom';
// function App(){
//         return(
//                 <div className='App'>
//                         <h1>Routing setup</h1>
//                         <Router>

//                         <Link to='/home'>Home Page</Link>
//                         <br/>
//                         <Link to='/about'>Home Page</Link>
//                        <Route path='/about'><About/></Route>
//                        <Route path='/home'><Home/></Route>

//                         </Router>
//                 </div>
//         )
// }
// function Home(){
//         return(
//         <div>
// <h1>Home Page</h1>
//    <p>This is home page</p>
//         </div>
//         )
// }
// function About(){
//         return(
// <div>
//         <h1>About page</h1>
//         <p>This is about page</p>
// </div>
//         )
// }
// export default App;

// Routing Example with Best Practice
// use React Router wrapper in index.js
// Navbar file for link
// Components in Separate FIles
// Complete example
// Interview Question
// import { Link, Route, Routes } from 'react-router-dom';
// import React from 'react';
// import Nav from './Nav';
// import Home from './Home';
// import About from './About';

// function App() {
//   return (
//     <div className='App'>
//       <Nav />
//       <Routes>
//         <Route path="/about" element={<About />} />
//         <Route path="/" exact={true} element={<Home />} />

//       </Routes>
//     </div>
//   );
// }

// export default App;

// 404 Page - Page NOt Found
// Import react Router
// Make Simple Routing
// Add 404 page
// Interview Question
// import React from "react";
// import { BrowserRouter as Router, Route, Link, Routes, Switch } from "react-router-dom";
// function App() {
//   return (
//     <div className="App">
//       <h1>404 Page - page is not found</h1>
//       <Link to="/">Home</Link> <br /> <br/>
//       <Link to="/about">About</Link> <br /> <br/>
//       <Link to='/login'>Login</Link> <br /> <br/>
//       {/* <a href="/about">About</a> // No we can't use Directly */}

//       <Routes>
//         <Route path="/" exact={true} element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/*" element={<PageNotFound />} />
//       </Routes>

//     </div>
//   );
// }
// function Home() {
//   return (
//     <div>
//       <h1>Home Page</h1>
//       <p>This is Home Page</p>
//     </div>
//   );
// }
// function About() {
//   return (
//     <div>
//       <h1>About Page </h1>
//       <p>This is about page</p>
//     </div>
//   );
// }
// function PageNotFound() {
//   return (
//     <div>
//       <h1>404 Page</h1>
//       <p>This is not found</p>
//     </div>
//   );
// }
// export default App;

// Dynamic Routing With Params 7:28
// what is Dynamic Ruting
// Make List With users Data
//  Add Routing
// Make Dynamic Routing
// Interview Question

// import React from "react";
// import {BrowserRouter as Router,Link, Route, Routes} from 'react-router-dom'
// import User from "./User";
// function App() {
//         let users = [
//                 {id: 1, name: 'Ashok', email:'ashord@981724gmail.com'},
//                 {id: 2, name: 'Ram', email:'ram@981724gmail.com'},
//                 {id: 3, name: 'Maharishi', email:'maharishi@981724gmail.com'},
//                 {id: 4, name: 'World', email:'world@981724gmail.com'},
//                 {id: 5, name: 'Universe', email:'universe@981724gmail.com'},
//                 {id: 6, name: 'Aditya', email:'aditya@981724gmail.com'},
//                 {id: 7, name: 'Makhan_lal', email:'makhan@981724gmail.com'},
//         ]
//   return (
//     <div className="App">
//       <h1>React in Dynamic Routing</h1>
//       {
//         users.map((item)=>
//                 <div> <Link to={"/user/"+item.id+"/"+item.name}><h3>{item.name}</h3></Link> </div>

//         )
//       }
//       <Routes>
//         <Route path="/user/:id/:name" element={<User/>}/>
//       </Routes>
//     </div>
//   );
// }
// export default App;

// Call Get Method API
// what is API?
// cALL API?
// Get API data in State
// Make List from API
// Interview Question

// import React, { useEffect } from "react";
// import { resolvePath } from "react-router-dom";
// function App() {
//   fetch("https://localhost:4000/todo").then((result) => {
//     result.json().then((res) => {
//       console.log("result", res);
//     });
//   });
//   return (
//     <div className="App">
//       <h1>Call Get Method API</h1>
//     </div>
//   );
// }
// export default App;

// import React, { useEffect, useState } from "react";
// import { resolvePath } from "react-router-dom";
// function App() {
//   const [data, setData] = useState([]);
//   useEffect(() => {
//     fetch(
//       "https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata"
//     ).then((result) => {
//       result.json().then((resp) => {
//         console.warn("result", resp);
//         setData(resp);
//       });
//     });
//   }, []);
//   console.warn(data);
//   return (
//     <div className="App">
//       <h1>Call Get Method API</h1>
//       <table border='1'>
//         <tr>
//           <td>Name</td>
//           <td>id</td>
//           <td>email</td>
//           <td>mobile</td>
//         </tr>
//         {
//                 data.map((item) => (
//           <tr>
//             <td>{item.userId}</td>
//             <td>{item.name}</td>
//             <td>{item.email}</td>
//             <td>{item.mobile}</td>
//           </tr>
//         ))}
//       </table>
//     </div>
//   );
// }
// export default App;

// postMan
// what is PostMan
// How to install Postman
// How to use it
// Test API
// Interview Question
// Here is nothing
// function App() {
//   return (
//     <div className="App">
//       <h1>Postman in React.js</h1>
//     </div>
//   );
// }
// export default App;

//Post Method with API
// Make A form
// Submit Data to API
// Test Result
// Interview Question

// function App(){
//   const [name, setName]=useState("");
//   const [email, setEmail]=useState("");
//   const [mobile, setMobile]=useState("");
//   function saveUser(){
//     console.warn({name, email, mobile});
//     let data={name, email, mobile}
//     fetch("https://localhost:400/todo", {
//       method:'POST',
//       headers:{
//         'Accept':'application/json',
//         'content-Type':'application/json'
//       },
//       body:JSON.stringify(data)
//     }).then((result) =>{
//       // console.warn("result", result)
//       result.json().then((resp)=>{
//         console.warn("response", resp)
//       })
//     })

//   }
//   return(
//     <div className="App">
//       <h1>Post Method with API</h1>
//       <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} name="name" placeholder="userName"/><br/> <br/>
//       <input type="email" value={email} onChange={(e)=>{setEmail(e.target.value)}} name="name" placeholder="Email"/><br/> <br/>
//       <input type="phone" value={mobile} onChange={(e)=>{setMobile(e.target.value)}} name="name" placeholder="Phone"/><br/> <br/>
//       <button type="submit" onClick={saveUser}>Save New User</button>
//     </div>
//   )
// }
// export default App;

// Delete Method WITH API
// Why we use the Delete Method?
// Add Delete Button in List.
//Make function and call delete API
// Interview Question

// function App() {
//   const [users, setUser] = useState([]);
//   useEffect(() => {
//     getList()
//   }, []);
//   console.warn(users);
// function getList(){
//   fetch("https://maharishi.com").then((result) => {
//     result.json().then((resp) => {
//       setUser(resp);
//     });
//   });
// }
//   function deleteUser(id){
//     // alert(id)
//     fetch(`https://localhost:4000/todo/${id}`, {
//       method:'DELETE'
//     }).then((result)=>{
//       result.json().then((resp) =>{
//         console.warn(resp)
//       })
//     })
//   }

//   return (
//     <div>
//       <h1>Delete Data with API Call</h1>
//       <table border='1'>
//         <tbody>
//           <tr>
//             <td>ID</td>
//             <td>Name</td>
//             <td>Email</td>
//             <td>Mobile</td>
//           </tr>{
//             users.map((item, i) =>{
//               <tr key={i}>
//                 <td>{item.userId}</td>
//                 <td>{item.name}</td>
//                 <td>{item.email}</td>
//                 <td>{item.mobile}</td>
//                 <td><button onClick={() =>deleteUser(item.id)}>Delete</button></td>
//               </tr>
//             })
//           }
//         </tbody>
//       </table>
//     </div>
//   );
// }
// export default App;

// Pre Filled Form
// Make a simple form.
// Add Update Button in list
// Set Values in list
// Populates values in from
// interview Question

// function App() {
//   const [users, setUser] = useState([]);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   useEffect(() => {
//     getList();
//   }, []);
//   console.warn(users);
//   function getList() {
//     fetch("https://maharishi.com").then((result) => {
//       result.json().then((resp) => {
//         setUser(resp);
//         setName(resp[0].name);
//         setName(resp[0].email);
//         setName(resp[0].mobile);
//       });
//     });
//   }
//   function deleteUser(id) {
//     // alert(id)
//     fetch(`https://localhost:4000/todo/${id}`, {
//       method: "DELETE",
//     }).then((result) => {
//       result.json().then((resp) => {
//         getList(id);
//       });
//     });
//   }
//   function selectUser(id) {
//     console.warn(users[id - 1]);
//     let item = users[id - 1];
//     setName(item.name);
//     setMobile(item.mobile);
//     setEmail(item.email);
//   }

//   return (
//     <div className="App">
//       <h1>Delete Data with API Call</h1>
//       <table border="1">
//         <tbody>
//           <tr>
//             <td>ID</td>
//             <td>Name</td>
//             <td>Email</td>
//             <td>Mobile</td>
//           </tr>
//           {users.map((item, i) => {
//             <tr key={i}>
//               <td>{item.userId}</td>
//               <td>{item.name}</td>
//               <td>{item.email}</td>
//               <td>{item.mobile}</td>
//               <td>
//                 <button onClick={() => deleteUser(item.id)}>Delete</button>
//               </td>
//               <td>
//                 <button onClick={() => selectUser(item.id)}>Update</button>
//               </td>
//             </tr>;
//           })}
//         </tbody>
//       </table>
//       <div>
//         <input type="text" value={name} /> <br /> <br />
//         <input type="text" value={email} /> <br /> <br />
//         <input type="text" value={mobile} /> <br /> <br />
//         <button>Update User</button>
//       </div>
//     </div>
//   );
// }
// export default App;

// Update Data With PUT Method
// Recap List Video
// Send Data with PUT API
// Test Result
// Interview Question
// function App() {
//   const [users, setUser] = useState([]);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [userId, setUserId]=useState(null)
//   useEffect(() => {
//     getList();
//   }, []);
//   console.warn(users);
//   function getList() {
//     fetch("https://maharishi.com").then((result) => {
//       result.json().then((resp) => {
//         setUser(resp);
//         setName(resp[0].name);
//         setName(resp[0].email);
//         setName(resp[0].mobile);
//         setUserId(resp[0].id)
//       });
//     });
//   }
//   function deleteUser(id) {
//     // alert(id)
//     fetch(`https://localhost:4000/todo/${id}`, {
//       method: "DELETE",
//     }).then((result) => {
//       result.json().then((resp) => {
//         getList(id);
//       });
//     });
//   }
//   function selectUser(id) {
//     console.warn(users[id - 1]);
//     let item = users[id - 1];
//     setName(item.name);
//     setMobile(item.mobile);
//     setEmail(item.email);
//     setUserId(item.id)
//   }
//   function updateUser(){
//    let item = {email, mobile, name, userId}
//     fetch(`https://localhost:4000/todo/${userId}`, {
//       method: 'PUT',
//       headers:{
//         'Accept':'application/json',
//         'content-Type':'application/json'
//       },
//       body:JSON.stringify(item)
//     }).then((result) => {
//       result.json().then((resp) => {
//         getList();
//       });
//     });

//   }

//   return (
//     <div className="App">
//       <h1>Delete Data with API Call</h1>
//       <table border="1">
//         <tbody>
//           <tr>
//             <td>ID</td>
//             <td>Name</td>
//             <td>Email</td>
//             <td>Mobile</td>
//           </tr>
//           {users.map((item, i) => {
//             <tr key={i}>
//               <td>{item.userId}</td>
//               <td>{item.name}</td>
//               <td>{item.email}</td>
//               <td>{item.mobile}</td>
//               <td>
//                 <button onClick={() => deleteUser(item.id)}>Delete</button>
//               </td>
//               <td>
//                 <button onClick={() => selectUser(item.id)}>Update</button>
//               </td>
//             </tr>;
//           })}
//         </tbody>
//       </table>
//       <div>
//         <input type="text" value={name} onChange={(e)=>setName(e.target.value)} /> <br /> <br />
//         <input type="text" value={email}  onChange={(e)=>setEmail(e.target.value)} /> <br /> <br />
//         <input type="text" value={mobile}  onChange={(e)=>setMobile(e.target.value)} /> <br /> <br />
//         <button onChange={updateUser}>Update User</button>
//       </div>
//     </div>
//   );
// }
// export default App;

// Previous State in Functional Component
//What is Previous Sate
// Why we need it
// How to get it and use it
// Another Important and tricky example
// Interview Question

// function App(){
//   const [count, setCount]=useState(1);
//   function updateCounter(){
//     // // setCount(Math.floor(Math.random()*10))
//     // let rand=Math.floor(Math.random()*10)
//     // setCount((pre) =>{
//     //   console.warn(pre);
//     //   // if(pre-rand<5){
//     //   //   alert("toPopup")
//     //   // }
//     //   if (pre<5) {
//     //     alert("low value");
//     //   }else{
//     //     return rand
//     //   }
//     // })
//     for(let i=0; i<5; i++){
//       setCount((pre) =>
//        {
//         return pre+1

//        })
//     }
//   }
//   return(
//     <div className="App">

//       <h1>Previous State in Functional Component</h1>
//       <h1>{count}</h1>
//       <button onClick={updateCounter}>Click me to update counter</button>
//     </div>
//   )
// }
// export default App;

// Previous Props with Hooks]
//What is previous Props
// Why we need it?
// How to get it and use it?
// we will use useRef Hooks for it.
// Interview Question

// function App(){
//   const [count, setCount]= useState(0)
//   return(
//     <div className="App">
//       <h1>Previous Props with Hooks</h1>
//       <User count={count}/>
//       <button onClick={()=>setCount(Math.random()*10)}>Update Count</button>
//     </div>
//   )
// }
// export default App;

// custom hooks
// POINT OF VIDEO :  CONTEXT API
// what we are going to do
// make common file for context file
// Make Provider Wrapper in app.js
// Make main js file for consumer CONTEXT
// MAKE BUTTON FILE FOR UPDATE CONTEXT
// mAKE hEADER ADN FOOTER FILE

// function App() {
//   return (
//     <div className="App">
//       <h1>Hello custom context</h1>
//     </div>
//   );
// }
// export default App;
// import { CommonContext } from "./Component/CommonContext";
// import React from "react";
// import Main from "./Component/Main";
// import ConvertButton from "./Component/ConverButton";
// import Header from "./Component/Header";
// import Footer from "./Component/Footer";
// class App extends React.Component {
//   constructor() {
//     super();

//     this.updateColor = (color) => {
//       this.setState({
//         color: color,
//       });
//     };

//     this.state = {
//       color: "green",
//       updateColor: this.updateColor,
//     };
//   }
//   render() {
//     return (
//       <div className="App">
//         <CommonContext.Provider value={this.state}>
//           <Header />

//           <CommonContext.Consumer value={this.state}>
//             {({ color }) => (
//               <h1 style={{ background: color }}>
//                 Complete and easy example fo context API
//               </h1>
//             )}
//           </CommonContext.Consumer>
//           <ConvertButton />
//           {/* <h1 style={{background:'white'}}>Complete and easy example fo context API</h1> */}

//           <Main />
//           <Footer />
//         </CommonContext.Provider>
//       </div>
//     );
//   }
// }
// export default App;

// 9:30 minutes
// Basic Interview Question React js
// What is React js
// React is a Javascript library
// User for front end development with good
// speed developed by Facebook
// The current version is 17.01

// What is component
// A piece of code that can reuse like function
// but more powerful than function 
// two types
// Class and functional component

// What is class component?
// More COmplex and powerful than functional component
// Because it has a life method and state 
// No need to use Hooks.

// What is FUnctional COmponent
// A component that has tno ES 6 CLASS IT USES a simple js function
// SImple and need hooks for performing states and life cycle methods
// Simple to define and recommended

// What is State
// Information HOLDER INSIDE COMPONENT ADN IT store any data like a variable
// When we update state component will render again but no in case of variable. 
// we can not use state outside to component

// What is Props
// Share data between component
// We can send data parent to child, child to parent, and in sibling component
// we can not change props in receiving component

// What is life cycle method?
// Some Method will execute on the component, mount, update and unmount we call them life cycle method
// Example:
// ComponentDidMount
// componentDidUpdate
// shouldComponentUpdate

// What is the Hooks?
// Functional component do not have state and life cycle method.
// To use state and life cycle method we can import hooks in functional component
// we can not use Hooks inside functional component

// What are the useState
// This is a hooks for use state in functional component
// Example be below
// const [data, setData]=useSate("Default value");

// What is useEffect
// This is a hooks for use lifecycle methods in a functional component
// example is below 
// React.useEffect(()=>{
  // useEffect
  //})

  // What is NPM
  // This is Node Package Manager which help us to the install library in react js
  // like map, form validation etc.
// npm install package-name
// npm uninstall package-name

// Part two
// What is Package.json?
// This file profile application details such as version, node package, description etc.
// npm install package-rename
// npm uninstall package - rename

// Can we use react js without npm
// Yes, we can use it like jquery also, for that we can
// import in root file our use cdn

// What we need to Develop React App
// For the Recommended way we ned, npm node, and any code editor.
// Otherwise we can use CDN also

// Can we use Ts with React js
// Yes, we can

// Can we use Jquery, angular, and Bootstrap with React.js
// Yes, We can.
// We can install packages for jquery and bootstrap
// We can use react package inside angular with npm install

// Can we connect react with the database Directly ?
// No, we need API for DB data.

// What is SPA.
// It stand for single Page Application
// which means application look like single page and NO reload or refresh on jumping on other page and Link.
// we can make single page application with react, angular and Vue

// Write a simple component in React.js
//  import React from "react";
//  function App(){
//   return(
//     <div className="App">
//       <h1>@ashok_rd from maharishi university</h1>
//     </div>
//   )
//  }
//  export default App;

// What is Jest?
// Jest is Unit Testing Framework 
// Jest is Recommended and easy to use with react js 

// end 9:44 minutes
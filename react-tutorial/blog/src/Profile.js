// import { useState } from "react";


// function Profile() {
//     const [logIn, setLogIn]=useState(false);
//     if (logIn) {
//         return(
//             <div>
//                 <h1>Profile Component</h1>
//             </div>
//         );
//     }else{
//         return(
//             <div>
//                 <h1>Hello world Profile Component</h1>
//             </div>
//         )
//     }
// }
// export default Profile;

// function Profile(){
//     const[loggedIn, setLoggedIn] = useState(false);
//     return(
//         <div>
//             {loggedIn?<h1>Welcome ashok_rd</h1>}
//         </div>
//     )
// }

// import { useState } from "react";
// function Profile(){
//     const[loggedIn, setLoggedIn]=useState(true)
//     // 1 2 4
//     return(
//         <div>
//             {loggedIn? <h1>Welcome ashok_rd</h1>:<h1>Welcome Guess</h1>}
//         </div>
//     )
// }
// export default Profile;

// function Profile(){
//     const[loggedIn, setLoggedIn]=useState(3)
//     return(
//         <div>
//             {loggedIn==1? <h1>Welcome user1</h1>
//             :loggedIn==2? <h1>Welcome user2 </h1>
//             :<h1>Welcome Guess</h1> }
//         </div>
//     )
// }
// export default Profile;


// function Profile(props){
//     return(
//         <div>
//           <h1>Profile Component</h1>
//           {/* <button onClick={()=>props.data() }>call data function</button> */}
//           <button onClick={props.data}>Call data function</button>
//         </div>
//     )
// }
// export default Profile;
import './Ram.css'
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"/>

function Ram(){
    return(
        <div className="container">
           <div className="menu">
            <ul>
                <li ><a href="commerce" >Commerce</a></li>
                <li><a href="home">Home</a></li>
                <li><a href="menu">Menu</a></li>
                <li><a href="help">Help us</a></li>
                <li><a href="contact">Contact us</a></li>
                <input type='text' placeholder='Search...'/>
                {/* <input type='submit' id='button'/> */}
            </ul>
           </div>

           <div className='data'>
            <div id='facebook' >Facebook</div>
            <div id='google'>Google</div>
            <div id='amazon'>Amazon</div>
            <div id='google'>Apple</div>
            <div id='facebook'>MicroSoft</div>
            <div id='google'>Instagram</div>
            <div id='facebook'>TCS</div>
            <div id='google'>Maharishi</div>
            <div id='facebook'>Chrome</div>
            <div id='google'>Mercedes</div>
            <div id='facebook'>Bolero</div>
            <div id='google'>Scorpio</div>
            <div id='facebook'>Thar</div>
            <div id='google'>BMW</div>
            <div id='facebook'>Samsung</div>
            <div id='google'>Redmi</div>
            <div id='facebook'>Realme</div>
            <div id='google'>Vivo</div>
            <div id='facebook'>Acer</div>
            <div id='google'>Dell</div>
            <div id='facebook'>HP</div>
            <div id='google'>MacBook</div>
            <div id='facebook'>Lava</div>
            <div id='google'>Nokia</div>
           </div>

         <footer>
            <div>
                <p> &copy; This is car selling Application in the React.js <br/>
                This application is made by ashok_rd from Maharishi university of information technology Lucknow <br/>
                If you want to know more about this application Contact us +9817245269
                </p>
            </div>
         </footer>
           
        </div>
    )
}
export default Ram;
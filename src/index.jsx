import pic from "./assets/ab.jpeg"
import d2 from "./assets/d2.png"
import d3 from "./assets/d3.png"
import d4 from "./assets/d4.png" 
import simpfer from "./assets/simfer.webp"
import smeg from "./assets/smeg.webp"
import './index.css';

export default  function Homepage(){

  
 

  
  return(
    <div>
      

      <div>
        <nav>
          <ul className="navul">
            
            <li> <a href="">Home</a></li>
            <li> <a href="">Home</a></li>
            <li> <a href="#skills">Home</a></li>
            <li> <a href="">Home</a></li>
            <li> <a href="">Home</a></li>
          </ul>

        </nav>

      </div>
      <div className="sec1">
        <div className="hh">
          <h3>
            Hello Everyone
          </h3>
          <p>
            I am Abdihakim Adan Student at the 
            University of Nairobi
          </p>
        </div>
        <div>
          <img src={pic} width="150px"></img>
        </div>
      </div>

      <div className="Marguewrapper">
        <div className="tech" id="skills">
          <h3>Tech Stack</h3>
        </div>
        <div className="margu">
          <div>
            <img src={d2} width="130px"></img>
          </div>
           <div>
            <img src={d3} width="130px"></img>
          </div>
           <div>
            <img src={d4} width="130px"></img>
          </div>
        </div>
      </div>
      <div>
        <div>
          <div className="Contactus">
            <div>
              <h1>
                contact us
              </h1>

              <div>
              
              <p>
                Subscribe to Our new Latter,
                Today and enjoy full access
              </p>
             

            </div>

            </div>
            <div className="textbox">
              <div>
                <input type="email" placeholder="Enter your email"></input>
              </div>
            </div>
            

          </div>

        </div>
      </div>
      <div className="footer">
        <div>
          <ul>
            <li>contacts</li>
            <li>email</li>
            <li>footer</li>
            <li>facebook</li>
          </ul>
        </div>
        <div>
          <ul>
            <li>
              our socials
            </li>
            <li>
              our procrams
            </li>
          </ul>
        </div>
        <div>
          <ul>
            <li>Last footer</li>
          </ul>
        </div>
      </div>
    </div>
  )

}

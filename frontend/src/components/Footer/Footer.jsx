// import React from 'react'
// import './Footer.css'
// import { assets } from '../../assets/assets'
// const Footer = () => {
//   return (
//     <div className='footer' id='footer'>
//       <div className="footer-content">
//         <div className="footer-content-left">
//             <img src={assets.logo} alt="" />
//             <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo labore illo quod suscipit ipsa excepturi earum omnis magnam distinctio ratione, voluptatum, harum nemo? Ducimus blanditiis quod ratione aut facilis unde?</p>
//             <div className="footer-social-items">
//                 <img src={assets.facebook_icon} alt="" />
//                 <img src={assets.twitter_icon} alt="" />
//                 <img src={assets.linkedin_icon} alt="" />
//             </div>  
//         </div>
//         <div className="footer-content-center">
//             <h2>COMPANY</h2>
//             <ul>
//                 <li>Home</li>
//                 <li>About Us</li>
//                 <li>Delivary</li>
//                 <li>Privacy Policy</li>
//             </ul>
//         </div>
//         <div className="footer-content-right">
//             <h2>GET IN TOUCH</h2>
//             <ul>
//                 <li>+91-630-155-0494</li>
//                 <li>contact@tomato.com</li>
//             </ul>
//         </div>
//       </div>
//       <hr />
//       <p className="footer-copyright">Copyright 2025 Toamto.com - All Rights Reserved.</p>
//     </div>
//   )
// }

// export default Footer

import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                <p>Copyright 2022. All rights reserved.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <a href="https://www.linkedin.com/in/karthikrayaprolu?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app "><img  src={assets.linkedin_icon} alt="" /></a>
                    
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>Get in Touch</h2>
                <ul>
                    <li>+91-630-155-0494</li>
                    <li>tomato.main@gmail.com</li>
                </ul>

            </div>
        </div>
        <hr />
        <p className="footer-copyright">
            &copy; 2022 Tomato. All rights reserved.
        </p>

    </div>
  )
}

export default Footer
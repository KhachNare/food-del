import React from 'react';
import './Footer.css';
import logo from '../../assets/logo.jpg';
import fb_icon from '../../assets/fb_icon.png';
import twitter_icon from '../../assets/twitter_icon.png';
import linkedin_icon from '../../assets/linkedin_icon.png';

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={logo} alt="" />
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, a eveniet quas illo pariatur autem, saepe, minima obcaecati repellendus explicabo expedita quidem consequuntur earum? Pariatur iure amet soluta tempora blanditiis?</p>
            <div className="footer-social-icons">
                <img src={fb_icon} alt="" />
                <img src={twitter_icon} alt="" />
                <img src={linkedin_icon} alt="" />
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
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+1-212-456-7890</li>
                <li>contact@tomato.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright 2026 c Tomato.com - All Right Reserved.</p>
    </div>
  )
}

export default Footer

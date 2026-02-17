import React from 'react'
import './footer.css'
import { IoMdPhonePortrait } from "react-icons/io";
import PlayStore from '../assets/play-store.png'
import AppStore from '../assets/app-store.png'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaSnapchat } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
    return (
        <div className='footer'>
            <div className='footer-top'>
                <table className='footer-table'>
                    <tbody>
                        <tr>
                            <th>NEED HELP</th>
                            <th>COMPANY</th>
                            <th>MORE INFO</th>
                            <th>STORE NEAR ME</th>
                        </tr>
                        <tr>
                            <td>Contact Us</td>
                            <td>About Us</td>
                            <td>T&Cs</td>
                            <td>Mumbai</td>
                        </tr>
                        <tr>
                            <td>Track Order</td>
                            <td>Investor Relations</td>
                            <td>Privacy Policy</td>
                            <td>Pune</td>
                        </tr>
                        <tr>
                            <td>Returns & Refunds</td>
                            <td>Careers</td>
                            <td>Sitemap</td>
                            <td>Bangalore</td>
                        </tr>
                        <tr>
                            <td>FAQs</td>
                            <td>Gift Vouchers</td>
                            <td>Get Notified</td>
                            <td>Hubbali</td>
                        </tr>
                        <tr>
                            <td>My Account</td>
                            <td>Community Initiatives</td>
                            <td>Blogs</td>
                            <td>View More</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className='footer-download'>
                <h2><IoMdPhonePortrait className="footer-icon" />Experience The Souled Store App</h2>
                <div className='store-icons'>
                    <img src={PlayStore} alt='play store' />
                    <img src={AppStore} alt='app store' />
                </div>
            </div>
            <div className='footer-social'>
                <p>Follow Us:</p>
                <div className='footer-social-icons'>
                    <FaFacebook className='facebook-icon' />
                    <FaInstagram className='instagram-icon' />
                    <FaSnapchat className='snapchat-icon' />
                    <FaXTwitter className='twitter-icon' />
                </div>
            </div>
            <div className='copyright'>
                    <p>Copyright © The Souled Store 2026-27</p>
                </div>
        </div>
    )
}

export default Footer

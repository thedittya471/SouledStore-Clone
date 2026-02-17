import React from 'react'
import './navbar.css'
import { NavLink } from 'react-router-dom'
import { SlMenu } from "react-icons/sl";
import { BsMicFill, BsSearch } from "react-icons/bs";
import { CgProfile } from "react-icons/cg";
import { FaRegHeart } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import Logo from '../assets/souled-store-logo.gif'

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className='navbar-left'>
            <SlMenu className='menu-icon' />
            <NavLink
                to="/men"
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
                MEN
            </NavLink>
            <NavLink
                to="/women"
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
                WOMEN
            </NavLink>
            <NavLink
                to="/sneakers"
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
                SNEAKERS
            </NavLink>
        </div>
        <div className='navbar-center'>
            <NavLink to='/'><img src={Logo} alt='logo' /></NavLink>
        </div>
        <div className='navbar-right'>
            <div className='search-bar'>
                <input type='text' placeholder='What are you looking for?' />
                <BsMicFill className='mic-icon' />
                <BsSearch className='search-icon' />
            </div>
            <div className='account'>
                <CgProfile className='profile-icon' />
                <FaRegHeart className='heart-icon' />
                <LuShoppingCart className='cart-icon' />
            </div>
        </div>
    </div>
  )
}

export default Navbar

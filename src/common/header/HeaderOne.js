import React from 'react';
import {Link} from "react-router-dom";
import LanguageSwitcher from './LanguageSwitcher';
import Nav from './Nav';
import SearchButton from './SearchButton';

export default class HeaderOne extends React.Component {
    render(){
        let publicUrl = process.env.PUBLIC_URL+'/'
        return (
            <>
                <header class="main-header main-header-one clearfix">
                    <div class="main-header-one__wrapper">
                        <div class="main-header-one__top">
                            <div class="container">
                                <div class="main-header-one__top-inner">
                                    <div class="main-header-one__top-address">
                                        <ul>
                                            <li>
                                                <div class="icon"><span class="icon-pin"></span></div>
                                                <div class="text"><p>27/52 Avenue, NY USA 685.</p></div>
                                            </li>

                                            <li>
                                                <div class="icon"><span class="icon-clock"></span></div>
                                                <div class="text"><p>Mon - Sat 8.00 - 18.00. Sun Closed</p></div>
                                            </li>
                                        </ul>
                                    </div>

                                    <div class="main-header-one__top-social-link">
                                        <ul>
                                            <li><a href="#"><i class="icon-facebook-app-symbol"></i></a></li>
                                            <li><a href="#"><i class="icon-pinterest"></i></a></li>
                                            <li><a href="#"><i class="icon-twitter"></i></a></li>
                                            <li><a href="#"><i class="icon-instagram"></i></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="main-header-one__bottom">
                            <nav class="main-menu main-menu--1">
                                <div class="main-menu__wrapper">
                                    <div class="container">
                                        <div class="main-menu__wrapper-inner">
                                            <div class="main-header-one__bottom-left">
                                                <div class="logo">
                                                    <Link to={process.env.PUBLIC_URL + `/`}><img src={publicUrl+"assets/images/resources/logo-1.png"} alt="" /></Link>
                                                </div>
                                            </div>

                                            <div class="main-header-one__bottom-right">
                                                <Nav />

                                                <div class="main-header-one__bottom-right-search">
                                                    <SearchButton />
                                                </div>

                                                <LanguageSwitcher />

                                                <div class="main-header-one__bottom-right-btn">
                                                    <Link to={process.env.PUBLIC_URL + `/`} class="thm-btn">+ Add Listing </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </nav>
                        </div>
                    </div>
                </header>
            </>
        )
    }
}
 import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';
import Latestnews from '../Components/Latestnews';
 
 const Homelayout = () => {
    return (
        <div>
            <header>
                <Header></Header>
                <section className='w-11/12 mx-auto'>
                    <Latestnews></Latestnews>
                </section>
            </header>
            <main>
                <sectiom className="left_nav"></sectiom>
                <sectiom className="main">
                    <Outlet></Outlet>
                </sectiom>
                <sectiom className="right_nav"></sectiom>
            </main>
        </div>
    );
 };
 
 export default Homelayout;
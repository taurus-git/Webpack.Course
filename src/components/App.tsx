import React, { Suspense } from 'react';
import { useState } from "react";
import * as classes from "./App.module.scss";
import { Link, Outlet } from "react-router-dom";
import About from "@/pages/about/About";
import imagePng from "@/assets/plane.png";
import imageJpg from "@/assets/nature.jpg";
import ImageSvg from "@/assets/home.svg";
import { MODE, PLATFORM } from "../../config/build/types/types";

function returnString () {
    returnNumber();
}

function returnNumber () {
    throw new Error();
}

export const App = () => {
    const [ count, setCount ] = useState<number>( 0 );

    //const increment = () => setCount( count + 1 );
    const increment = () => returnString();


    /*returnString(55);

    //Tree shaking
    //применяется когда нужно сделать два отдельных билда
    if(__PLATFORM__ === PLATFORM.DESKTOP) {
        return <div>Is Desktop platform</div>
    }

    if(__PLATFORM__ === PLATFORM.MOBILE) {
        return <div>Is Mobile platform</div>
    }

    if(__ENV__ === MODE.DEV) {
        console.log('This is dev mode');
    }
*/
    return (
        <div data-testid="App.DataTestId">
            <h1 data-testid="platform">Platform = {__PLATFORM__}</h1>

            <div>
                <img src={ imagePng } height={ 100 } alt=""/>
                <img src={ imageJpg } height={ 100 } alt=""/>
            </div>

            <div data-testid="svg">
                <ImageSvg fill={ 'red' } height={ 100 } width={ 100 }/>
            </div>
            <nav>
                <li data-testid="home">
                    <Link to={ '/' }>Home</Link>
                </li>
                <li>
                    <Link to={ '/about' }>About</Link>
                </li>
                <li>
                    <Link to={ '/shop' }>Shop</Link>
                </li>
            </nav>
            <h1 className={ classes.value }>{ count }</h1>
            <button className={ classes.button } onClick={ increment }><span>Plus</span></button>

            <Suspense fallback={ <div>Loading...</div> }>
                <Outlet/>
            </Suspense>

            <About/>
        </div>

    );
}


import React from "react";

import { useSelector, useDispatch } from 'react-redux';

import {addToCart} from '../actions/cartActions';

import { deleteFromCart } from "../actions/cartActions";

import Checkout from "../components/Checkout";

export default function Cartscreen() {

    const cartstate = useSelector(state => state.cartReducer)

    const cartItems = cartstate.cartItems

    var subtotal = cartItems.reduce((x, item)=> x+item.price, 0)

    const dispatch = useDispatch()

    return (
        <div>
            <div className="row justify-content-center">

                <div className="col-md-6">
                    <h1 id="moja-kosarica-naslov">Moja košarica</h1>

                    {cartItems.map(item => {
                        return <div className="flex-container">

                            <div id="moja-kosarica-detalji">
                                <h1>{item.name} [{item.varient}]</h1>
                                <h1>Cijena : {item.quantity} * {item.prices[0][item.varient]} = {item.price} €</h1>
                                <h1 style={{display: 'inline'}}>Količina : </h1>
                                <i className="fa fa-minus" aria-hidden="true" onClick={()=>{dispatch(addToCart(item, item.quantity-1, item.varient))}}></i>
                                <b>{item.quantity}</b>
                                <i className="fa fa-plus" aria-hidden="true" onClick={()=>{dispatch(addToCart(item, item.quantity+1, item.varient))}}></i>
                                <hr/>
                            </div>
                            <div id="moja-kosarica-slika">
                                <img src={item.image} style={{height:'80px', width:'80px'}}/>
                            </div>
                            <div id="moja-kosarica-smece">
                                <i className="fa fa-trash" aria-hidden="true" onClick={()=>{dispatch(deleteFromCart(item))}}></i>
                            </div>

                        </div>
                    })}



                </div>

                <div id="moja-kosarica-placanje" className="col-md-4">
                    <h1 id="moja-kosarica-ukupno">Ukupno : {subtotal} €</h1>
                    <Checkout subtotal={subtotal}/>
                </div>

            </div>
        </div>
    )
}
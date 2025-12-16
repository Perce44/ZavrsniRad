import React from "react";
import {useDispatch} from 'react-redux';
import StripeCheckout from 'react-stripe-checkout';
import { placeOrder } from "../actions/orderActions";


export default function Checkout({subtotal}){

    const dispatch = useDispatch();

    function tokenHandler(token){

        console.log(token);
        dispatch(placeOrder(token, subtotal));


    }

    return (
        	<div>
                <StripeCheckout
                 amount={subtotal * 100}
                 shippingAddress
                 token={tokenHandler}
                 stripeKey='pk_test_51Nn3kaAyvGhGYWANm8g8Bc5bLMnun3Iphcbhy7tk5BXcpdQLVjHmSeCycueJmYOvZBMAkcRFPOW2jnoh2vmGFPAu00us8bjJ4W'
                 currency="EUR"
                >




                    <button className="btn">Plati</button>




                </StripeCheckout>

            </div>
    )
}
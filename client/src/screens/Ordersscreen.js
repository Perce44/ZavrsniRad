import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserOrders } from '../actions/orderActions';

export default function Ordersscreen() {

    const dispatch = useDispatch();
    const ordersState = useSelector(state => state.getUserOrdersReducer);
    const { orders, error, loading } = ordersState;


    useEffect(() => {

        dispatch(getUserOrders());

    }, [])

    return (
        <div>
            <h2>Moje Narudžbe</h2>
            <div className=" justify-content-center">

                {loading && (<h1>Loading...</h1>)}
                {error && (<h1>Greška</h1>)}
                {Array.isArray(orders) && orders.length > 0 ? (
                    orders.map(order => {
                        return (
                            <div id="moje-narudzbe-container" className="col-md-8 shadow p-3 mb-5 bg-white rounded">
                                <div className="flex-container">
                                    <div id="moje-narudzbe-narudzba">
                                        <h1>Narudžba</h1>
                                        <hr/>
                                        {order.orderItems.map(item => {
                                            return <div>
                                                <p>{item.name} [{item.varient}] * {item.quantity} = {item.price}</p>
                                            </div>
                                        })}
                                    </div>
                                    <div id="moje-narudzbe-adresa">
                                        <h1>Adresa</h1>
                                        <hr/>
                                        <p>{order.shippingAddress.street}</p>
                                        <p>{order.shippingAddress.city}</p>
                                        <p>{order.shippingAddress.pincode}</p>
                                        <p>{order.shippingAddress.country}</p>
                                    </div>
                                    <div id="moje-narudzbe-detalji">
                                        <h1>Detalji</h1>
                                        <hr/>
                                        <p>Cijena: {order.orderAmount}</p>
                                        <p>Datum: {order.createdAt.substring(0, 10)}</p>
                                        <p>Id narudžbe: {order._id}</p>
                                    </div>
                                </div>

                            </div>
                        );
                    })
                ) : (
                    <p>No orders available</p>
                )}
            </div>
        </div>
    )
}
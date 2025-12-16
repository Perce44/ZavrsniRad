import React from 'react';

import { useSelector, useDispatch } from 'react-redux';

import { logoutUser } from '../actions/userActions';



export default function Navbar() {
    const cartState = useSelector(state => state.cartReducer);
    const userstate = useSelector(state => state.loginUserReducer);
    const { currentUser } = userstate;
    const dispatch = useDispatch();

    return (
        <div>
            <nav className="navbar shadow p-3 mb-5 bg-white rounded">
                <a className="navbar-brand" href="/">Početna stranica</a>

                <div id="navbarNav">
                    <ul>

                        <>
                            <li className="nav-item">
                                <a className="nav-link" href="/cart">
                                    Košarica {cartState.cartItems.length}
                                </a>
                            </li>

                            {currentUser ? (
                                <>
                                    {currentUser.isAdmin ? (
                                        <>
                                            <li className="nav-item">
                                                <a className="nav-link" href="/admin">
                                                    Admin
                                                </a>
                                            </li>
                                            <li className="nav-item">
                                                <a className="nav-link" href="/" onClick={() => dispatch(logoutUser())}>
                                                    Logout
                                                </a>
                                            </li>
                                        </>
                                    ) : (
                                        <>
                                            <li className="nav-item">
                                                <a className="nav-link" href="/orders">
                                                    {currentUser.name} Narudžbe
                                                </a>
                                            </li>
                                            <li className="nav-item">
                                                <a className="nav-link" href="/" onClick={() => dispatch(logoutUser())}>
                                                    Logout
                                                </a>
                                            </li>
                                        </>
                                    )
                                    }
                                </>
                            ) : (
                                <li className="nav-item">
                                    <a className="nav-link" href="/login">
                                        Login
                                    </a>
                                </li>
                            )}
                        </>
                    </ul>
                </div>
            </nav>
        </div>
    )
}
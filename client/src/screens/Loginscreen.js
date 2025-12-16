import React, {useState, useEffect} from 'react';

import {useDispatch, useSelector} from 'react-redux';

import { loginUser } from '../actions/userActions';


export default function Loginscreen(){

    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    
    const dispatch = useDispatch();

    useEffect(() => {

        if(localStorage.getItem('currentUser')){
            window.location.href='/'
        }

    }, [])

    function login(){

        const user = {email, password}
        dispatch(loginUser(user))
    }

    return (
        <div>
            <div className="row justify-content-center">
                <div className="col-md-5">

                    <div id="login-forma" className="shadow p-3 mb-5 bg-white rounded">
                        <h1>Login</h1>

                        <label>Email adresa:</label>
                        <input 
                         required
                         type="email" 
                         placeholder="email" 
                         className="form-control" 
                         value={email}
                         onChange={(e)=>{setemail(e.target.value)}}
                        />

                        <label>Lozinka:</label>
                        <input 
                         required
                         type="password"
                         placeholder="lozinka" 
                         className="form-control" 
                         value={password}
                         onChange={(e)=>{setpassword(e.target.value)}}
                        />

                        <button onClick={login} id="btn-login" className="btn">Login</button>

                        <br/><a href="/Register">Registracija</a>

                    </div>
                </div>
            </div>
        </div>
            
    )
}
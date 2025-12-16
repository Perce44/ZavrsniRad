import React, { useState, useEffect } from 'react';

import {useDispatch, useSelector} from 'react-redux';

import { registerUser } from '../actions/userActions';



export default function Registerscreen() {

    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const [cpassword, setcpassword] = useState('');


    const dispatch = useDispatch();

    function register() {

        if(password != cpassword){
            alert("Lozinka nije ista.")
        }
        else{
            const user={
                name,
                email,
                password
            }
            console.log(user);
            dispatch(registerUser(user))
            window.location.href='/login'
        }
    }

    return (
        <div>
            <div className="row justify-content-center">
                <div className="col-md-5">

                    <div id="registracija-forma" className="shadow p-3 mb-5 bg-white rounded">
                        <h1>Registracija</h1>

                        <label>Ime:</label>
                        <input
                         required
                         type="text" 
                         placeholder="ime" 
                         className="form-control" 
                         value={name}
                         onChange={(e)=>{setname(e.target.value)}}
                        />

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

                        <label>Ponovite lozinku:</label>
                        <input
                         required
                         type="password"
                         placeholder="ponovite lozinku" 
                         className="form-control" 
                         value={cpassword}
                         onChange={(e)=>{setcpassword(e.target.value)}}
                        />

                        <button onClick={register} id="btn-registracija" className="btn">Registracija</button>

                        <br/><a href="/login">Login</a>

                    </div>
                </div>
            </div>
        </div>
    )
}
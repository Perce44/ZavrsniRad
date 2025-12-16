import React, {useState} from "react"
import { useDispatch, useSelector } from "react-redux"
import { addToCart } from "../actions/cartActions"

export default function Meal({meal}) {
    const [quantity, setquantity] = useState(1)
    const [varient, setvarient] = useState("mala")

    const dispatch = useDispatch()
    function addtocart(){

        dispatch(addToCart(meal, quantity, varient))
    }

    return (
        <div className="shadow-lg p-3 mb-5 bg-white rounded">
            <h1>{meal.name}</h1>
            <img src={meal.image} className="img-fluid"/>

            <div className="flex-container">

                <div className="w-100 m-1">
                    <p>Veličina</p>
                    <select className="form-control" value={varient} onChange={(e) => {setvarient(e.target.value)}}>
                        {meal.varients.map(varient =>{
                            return <option value={varient}>{varient}</option>
                        })}
                    </select>
                </div>

                <div className="w-100 m-1">
                    <p>Količina</p>
                    <select className="form-control" value={quantity} onChange={(e)=>{setquantity(e.target.value)}}>
                        {[...Array(10).keys()].map((x, i) => {

                            return <option value={i+1}>{i+1}</option>

                        })}
                    </select>

                </div>
            </div>

            <div className="flex-container">
                <div className="m-1 w-100">
                    <h1 className="mt-3">Cijena: {meal.prices[0][varient] * quantity} €</h1>
                </div>
                <div className="m-1 w-100">
                    <button className="btn" onClick={addtocart}>Dodaj u košaricu</button>
                </div>
            </div>
        </div>
    )
}
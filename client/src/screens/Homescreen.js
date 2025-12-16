import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllMeals } from '../actions/mealActions'
import Meal from '../components/Meal'



export default function Homescreen() {

    const dispatch = useDispatch();

    const mealsState = useSelector(state => state.getAllMealsReducer)

    const { meals, error, loading } = mealsState

    useEffect(() => {
        dispatch(getAllMeals())

    }, [])

    return (
        <div>
            <div className='row justify-content-center'>



                {loading ? (
                    <h1>Loading...</h1>
                ) : error ? (
                    <h1>Something went wrong</h1>
                ) : (

                    meals.map(meal => {

                        return <div className='col-md-3 m-3'  key={meal._id}>
                            <div>
                                <Meal meal={meal} />
                            </div>
                        </div>

                    })


                )}



            </div>
        </div>
    )
}
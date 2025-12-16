export const addToCart = (meal, quantity, varient) => (dispatch, getState) => {

    var cartItem = {
        name: meal.name,
        _id: meal._id,
        image: meal.image,
        varient: varient,
        quantity: Number(quantity),
        prices: meal.prices,
        price: meal.prices[0][varient] * quantity
    }

    if (cartItem.quantity > 10) {
        
        alert('Maksimalna količina je 10.')
    }
    else {
        if (cartItem.quantity < 1) {
           
            dispatch({ type: 'DELETE_FROM_CART', payload: meal })
        
        }
        else {
          
            dispatch({ type: 'ADD_TO_CART', payload: cartItem })
       
        }
    }

    const cartItems = getState().cartReducer.cartItems
    localStorage.setItem('cartItems', JSON.stringify(cartItems))

}

export const deleteFromCart = (meal) => (dispatch, getState) => {

    dispatch({ type: 'DELETE_FROM_CART', payload: meal })


    const cartItems = getState().cartReducer.cartItems
    localStorage.setItem('cartItems', JSON.stringify(cartItems))

}
import axios from 'axios';

export const registerUser=(user)=>async dispatch=>{


    dispatch({type : 'USER_REGISTER_REQUEST'})

    try {
        
        const response = await axios.post('/api/users/register', user)
        console.log(response);
        dispatch({type : 'USER_REGISTER_SUCCESS'})

    } catch (error) {
        
        dispatch({type : 'USER_REGISTER_FAILED', payload : error})

    }

}

export const loginUser=(user)=>async dispatch=>{

    dispatch({type:'USER_LOGIN_REQUEST'})

    try {
        const response = await axios.post('/api/users/login', user)
        console.log(response);
        dispatch({type: 'USER_LOGIN_SUCCESS', payload: response.data})
        localStorage.setItem('currentUser', JSON.stringify(response.data))
        window.location.href='/'

    } catch (error) {
        dispatch({type: 'USER_LOGIN_FAILED', payload: error})
    }

}


export const logoutUser=()=>dispatch=>{

    localStorage.removeItem('currentUser')

}

export const getUser = ()=>async (dispatch, getState)=>{

    const currentUser = getState().loginUserReducer.currentUser;

    dispatch({type: 'GET_USER_REQUEST'})

    try {
        const response = await axios.post('/api/users/getuser', {name : currentUser.name})
        console.log(response);
        dispatch({type: 'GET_USER_SUCCESS', payload : response.data})

    } catch (error) {
        dispatch({type: 'GET_USER_FAILED', payload : error})

    }

}

export const deleteUser = (userid) => async (dispatch, getState) => {
    dispatch({ type: 'DELETE_USER_REQUEST' });
  
    try {
      await axios.delete('/api/users/deleteuser', { data: { userid } });
  
      dispatch({ type: 'DELETE_USER_SUCCESS', payload: userid });
  
      const updatedUsers = getState().getUserReducer.users;
      localStorage.setItem('users', JSON.stringify(updatedUsers));

    } catch (error) {
      dispatch({ type: 'DELETE_USER_FAILED', payload: error });
    }
  };

export const registerUserReducer =(state={}, action) =>{

    switch(action.type){

        case 'USER_REGISTER_REQUEST' : return{
            loading : true
        }
        case 'USER_REGISTER_SUCCESS' : return{
            loading : false,
            success : true
        }
        case 'USER_REGISTER_FAILED' : return{
            loading : false,
            error : action.payload
        }
        default : return state

    }

}


export const loginUserReducer =(state={}, action) =>{

    switch(action.type){

        case 'USER_LOGIN_REQUEST' : return{
            loading : true
        }
        case 'USER_LOGIN_SUCCESS' : return{
            loading : false,
            success : true,
            currentUser : action.payload
        }
        case 'USER_LOGIN_FAILED' : return{
            loading : false,
            error : action.payload
        }
        default : return state
    }

}

export const getUserReducer = (state = { users: [], loading: false, error: null }, action) => {
    switch (action.type) {
      case 'GET_USER_REQUEST':
        return {
          ...state,
          loading: true,
        };
      case 'GET_USER_SUCCESS':
        return {
          ...state,
          loading: false,
          users: action.payload,
        };
      case 'GET_USER_FAILED':
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      default:
        return state;
    }
  };

  export const deleteUserReducer = (state = { users: [], loading: false, error: null }, action) => {
    switch (action.type) {
      case 'DELETE_USER_REQUEST':
        return {
          ...state,
          loading: true,
        };
      case 'DELETE_USER_SUCCESS':
        const updatedUsers = state.users.filter((user) => user._id !== action.payload);
        return {
          ...state,
          loading: false,
          users: updatedUsers,
        };
      case 'DELETE_USER_FAILED':
        return {
          ...state,
          loading: false,
          error: action.payload,
        };
      default:
        return state;
    }
  };
  
  

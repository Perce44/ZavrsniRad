import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUser, deleteUser } from '../actions/userActions';

export default function Adminscreen() {
  const dispatch = useDispatch();
  const userstate = useSelector((state) => state.getUserReducer);
  const { users, error, loading } = userstate;

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]); 

  const handleDeleteUser = (userId) => {
    dispatch(deleteUser(userId));
  };

  return (
    <div>
      <div className="justify-content-center">
        {loading && <h1>Loading...</h1>}
        {error && <h1>Greška</h1>}
        {Array.isArray(users) && users.length > 0 ? (
          users.map((user) => {
            return (
              <div id="korisnik-container" className="col-md-4 shadow p-3 mb-5 bg-white rounded" key={user._id}>
                <div className="flex-container">
                  <div id="korisnik-id">
                    <h1>
                      Korisnik{' '}
                      <i
                        className="fa fa-trash"
                        aria-hidden="true"
                        onClick={() => {
                          handleDeleteUser(user._id); 
                        }}
                      ></i>
                    </h1>
                    <hr />
                    <div>
                      <p>Ime: {user.name} </p>
                      <p>Email: {user.email} </p>
                      {user.isAdmin ? <p>Admin</p> : <p>User</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p>No users available</p>
        )}
      </div>
    </div>
  );
}

import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../../firebbase_auth";

const Login = () => {
  const [user, setUser] = useState(null);

  const handleSignIn = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        console.log(result.user);
        setUser(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const provider = new GoogleAuthProvider();
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        setUser(null);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="text-center">
      <h1>Please Login</h1>

      {user ? (
        <button className="border rounded-lg p-2 mt-2" onClick={handleSignOut}>
          Sign Out
        </button>
      ) : (
        <button onClick={handleSignIn} className="border rounded-lg p-2 mt-2">
          Sign in With Google
        </button>
      )}
      {user && (
        <div className="text-center">
          <h1>{user.displayName}</h1>
          <p>{user.email}</p>
          <img src={user.photoURL} alt="" />
        </div>
      )}
    </div>
  );
};

export default Login;

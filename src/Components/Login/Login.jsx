import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import React from 'react';
import { auth } from '../../firebbase_auth';

const Login = () => {

    const handleSignIn= () =>{

        signInWithPopup(auth,provider)
        .then(result=>{
            console.log(result)
        })
        .catch(error=>{
            console.log(error)
        })

    }

    const provider=new GoogleAuthProvider();


    return (
        <div className='text-center'>
            <h1  >Please Login</h1>
            <button onClick={handleSignIn} className='border rounded-lg p-2 mt-2'>Sign in With Google</button>
        </div>
    );
};

export default Login;
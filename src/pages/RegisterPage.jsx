

import { useContext } from "react";
import { useState } from "react";
import AuthContext from "../context/AuthContext";
import Navbar from "../components/common/Navbar";


const RegisterPage = () => {

    //Here we define javascript code

    //why we usestate
    //We use the useState hook to manage the froms input state for email and password.
    // as will as any loading or error states
    // This line intializes the email state varible with an empty string and provides the setEmail function to update it. 
    const [email , setEmail]= useState('');

    //This line intialize the password state varible and its updates function.
    const [password_hash, setPassword_Hash] = useState('');

    //This line initailize the loading state, which track whether the registration process is in progrss
    const [loading , setLoading] = useState(false);

    //This line initailize the error state varible, which will store any registration error meassage
    const[error , setError] =useState(null);

    const {registerAuth} = useContext(AuthContext);

    //Why we use an asynchronous function for 'handleSubmit':
    //The registration process involves a request to the backend, which is an 
    // asychronous operation. Using async/await makes the code more readable and
    // helps us handle the sequence of events (sending the request, waiting for a response)...
    //This asynchrounonus function is called when the form is submitted

    const handleSubmit = async (e) => {
        // e.preventDefault() prevent the default from submission behaviour, which could cause a page reload
        e.preventDefault();

        //Set the loading state to true to indicate that the registration process has started
        setLoading(true);

        // Clear any previous error massage before attemping a new registration
        setError(null);
        
        //A try....catch block is used to handle success and failure of the asynchronous operation.
        try{
            //call the register function from the AuthContext
            //The await keyword pauses the execution intil the register promise is resolved
            await registerAuth(email, password_hash)
        } catch(error){
           //if an error occurs during registration, the catch block is executed
           //Log the error to the console for debuging purpose
           console.error(error);
           
           
           //we check for a specific error maessage to provide better feedback to the user
           //The ? operator is a ternary operator, which is shorthand for an if...else statement
           const errorMessage = 
           error.message === "Email already exist"
            ? " This email is already in use. Please try a different one"
           :"Failed to register please try again later;"
//Set the error state with the apporopiate meassage, which will displayed to the user.
        setError(errorMessage);
        }finally{
            setLoading(false);
            setEmail('');
            setPassword_Hash('');
        }
        
    };


    // The return statement renders thecomponent's JSX(React's syntax for HTML-like code)
    return(
        // We use the standard HTML tags with Bootstrap classes for styling to maintain
        //consistancy across our components....
        //This is the main Container div with Bootstrap classes for centering content
        <div className="container d-flex justify-content-center align-items-center" style={{minHeight:'80vh'}} >
            {/* This div acts as a card wit padding, a shadow, and a fixed width */}
            <div className="card p-4 shadow-sm" style={{width:'25rem'}}>
                {/* A heading for the form */}
                <h2 className="text-center mb-4">Register</h2>
                {/* we use conditional rendering to show error massage if the `error`state is not null */}
                {/* If error is a truthy value, the div with the alert will be renderd */}
                {error && <div className="alert alert-danger">{error}</div>}
                {/* The form element with an onSubmit event handler taht calls `handleSubmit`function */}
                <form onSubmit={handleSubmit}> 
                    {/*  A div for the email input */}
                    <div className="mb-3">
                    {/* A label for the email input. htmlFor links to the input field's id */}
                    <label htmlFor="forEmail" className="form-label">Email Address</label>
                    {/* The email input field */}
                    <input
                    type="email"
                    className="form-control"
                    id="forEmail"
                    placeholder="Enter email"
                    //value={email} binds the input's value to the email state
                    value={email}
                    // onChange updates the email state whenever the user types....
                    onChange={(e => setEmail(e.target.value))}
                    // reqiurd is an HTML attribute that makes the field manadatory
                    required
                    />
                    </div>
                    </form>

                    <form onSubmit={handleSubmit}> 
                    {/*  A div for the password input */}
                    <div className="mb-3">
                    {/* A label for the password input. htmlFor links to the input field's id */}
                    <label htmlFor="forPassword" className="form-label">Password</label>
                    {/* The password input field */}
                    <input
                    type="password"
                    className="form-control"
                    id="forpassword"
                    placeholder="Enter Password"
                    //value={email} binds the input's value to the password state
                    value={password_hash}
                    // onChange updates the password state whenever the user types....
                    onChange={(e => setPassword_Hash(e.target.value))}
                    // reqiurd is an HTML attribute that makes the field manadatory
                    required
                    />
                    </div>

                    {/* The Submit Button */}
                    <button
                    type="submit"
                    className="btn btn-primary w-100"
                    //The disabled attribute is set to true if loading true
                    //preventing multiple submission while a request is in progress
                    disabled={loading}
                    >
                        {/* This uses a ternary to conditionally conditionally change the button's text  */}
                        {/* based on the loading state */}
                        {loading ? 'Registering....' : 'Register'}
                        </button> 
                </form>
            </div>
        </div>

    
    )
}
export default RegisterPage;
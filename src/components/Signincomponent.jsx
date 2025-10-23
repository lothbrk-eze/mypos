import React,{useState} from 'react'
import { Link ,useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
import { FaEnvelope, FaLock, FaSignInAlt } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';

const Signincomponent = () => {
    let navigate=useNavigate()
    // initialize the two states
    const[emailOrUsername,setEmailOrUsername]=useState("john@gmail.com")
    const[password,setPassword]=useState("1234")

    // update the value of the two states

    // come up with 3 states of posting data
    const[loading,setLoading]=useState("")
    const[success,setSuccess]=useState("")
    const[error,setError]=useState("")
  
    // function to signin
    const location = useLocation()
    const fromPath = location.state?.fromPath || "/"
    const pendingProduct = location.state?.product

    const submit = async (e) =>{
        e.preventDefault()
        setLoading("Please wait...")
        try {
            
            // create an envelope to carry your data
            // the envelope name is formdata
            const formdata = new FormData()
            // Support either email or username
            if (String(emailOrUsername).includes('@')) {
              formdata.append("email", emailOrUsername)
            } else {
              formdata.append("username", emailOrUsername)
            }
            formdata.append("password",password)

            const response =await axios.post("https://bombadir.pythonanywhere.com/api/signin" ,formdata)

        setLoading("")
        setSuccess(response.data.message)
        // save user in the local storage
        if(response.data.user){
            localStorage.setItem("user", JSON.stringify(response.data.user))
            window.dispatchEvent(new Event('user-auth-changed'))

            // redirect the user to intended page
            if (pendingProduct && fromPath === '/order') {
              navigate('/order', { state: { product: pendingProduct } })
            } else {
              navigate(fromPath)
            }

        }
        
  
        } catch (error) {
            setLoading("")
            setError(error.message)
            
        }
    }

return (
<div className=' row justify-content-center mt-4 '>
<div className='col-md-6 card shadow p-4 '>
<h1 className='text-center'>Sign in</h1>
{/* bind the variables */}
<h2 className="text-warning"> {loading}</h2>
<h2 className="text-success"> {success}</h2>
<h2 className="text-danger">{error}</h2>

<form action="" onSubmit={submit}  className='text-center'>
   <div className="input-group mb-3">
        <span className="input-group-text">
          <FaEnvelope />
        </span>
        <input
          type="text"
          placeholder="Email or Username"
          className="form-control"
          onChange={(e) => setEmailOrUsername(e.target.value)}
        />
      </div>

      <div className="input-group mb-3">
        <span className="input-group-text">
          <FaLock />
        </span>
        <input
          type="password"
          placeholder="Password"
          className="form-control"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary w-100">
        <FaSignInAlt className="me-2" />
        Sign In
      </button>

<p>Don't have an account? <Link to= "/signup" state={location.state}> Sign up</Link></p>
</form>
</div>
</div>
)
}

export default Signincomponent

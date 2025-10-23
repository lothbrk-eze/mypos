import React,{useState} from 'react'
import { Link ,useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'
import { FaEnvelope, FaLock, FaUser, FaPhone, FaUserPlus } from 'react-icons/fa';
import 'bootstrap/dist/css/bootstrap.min.css';

const Signupcomponent = () => {
    let navigate=useNavigate()
    const location = useLocation()
    const fromPath = location.state?.fromPath || "/"
    const pendingProduct = location.state?.product

    const[username,setUsername]=useState("")
    const[email,setEmail]=useState("")
    const[phone,setPhone]=useState("")
    const[password,setPassword]=useState("")

    const[loading,setLoading]=useState("")
    const[success,setSuccess]=useState("")
    const[error,setError]=useState("")
  
    const submit = async (e) =>{
        e.preventDefault()
        setLoading("Please wait...")
        try {
            const formdata = new FormData()
            formdata.append("username",username)
            formdata.append("email",email)
            formdata.append("phone",phone)
            formdata.append("password",password)

            // TODO: replace with your signup API endpoint
            const response =await axios.post("https://bombadir.pythonanywhere.com/api/signup" ,formdata)

            setLoading("")
            setSuccess(response.data.message || "Account created!")
            if(response.data.user){
                localStorage.setItem("user", JSON.stringify(response.data.user))
                window.dispatchEvent(new Event('user-auth-changed'))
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
<h1 className='text-center'>Sign up</h1>
<h2 className="text-warning"> {loading}</h2>
<h2 className="text-success"> {success}</h2>
<h2 className="text-danger">{error}</h2>

<form action="" onSubmit={submit}  className='text-center'>
   <div className="input-group mb-3">
        <span className="input-group-text">
          <FaUser />
        </span>
        <input
          type="text"
          placeholder="Username"
          className="form-control"
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </div>

   <div className="input-group mb-3">
        <span className="input-group-text">
          <FaEnvelope />
        </span>
        <input
          type="email"
          placeholder="Email"
          className="form-control"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

   <div className="input-group mb-3">
        <span className="input-group-text">
          <FaPhone />
        </span>
        <input
          type="tel"
          placeholder="Phone Number"
          className="form-control"
          onChange={(e) => setPhone(e.target.value)}
          required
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
          required
        />
      </div>

      <button type="submit" className="btn btn-primary w-100">
        <FaUserPlus className="me-2" />
        Sign Up
      </button>

<p>Already have an account? <Link to= "/signin" state={location.state}> Sign in</Link></p>
</form>
</div>
</div>
)
}

export default Signupcomponent



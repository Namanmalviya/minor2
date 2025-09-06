import {useNavigate} from 'react-router-dom'
import axios from 'axios';
import {useState} from 'react';

function Login(){
const navigate=useNavigate();

const [email , setEmail]=useState('')
const[password,setPassword]=useState('')

const tohome=async()=>{
    try{
        const response= await axios.post('http://localhost:5000/Login',{
            email:email,
            password:password
        })
        if(response.status===201 || response.data.message==='user present'){
            navigate('/Home')
        }
        
        console.log(email)
        console.log(password);
    }
    catch(err)
    {
        if(err.status===400 || err.data.message==='please signup'){
            alert('please signup')
        }
        console.log(err);
    }
}
const tosignup=()=>{
    navigate('/Signup')
}

    return(<>
    <div className='h-screen flex justify-center items-center  bg-slate-100'>
            <div className='h-[400px] w-[300px] border-solid border-2 border-black bg-purple-300 rounded-2xl '>
                <h3 className="flex justify-center mt-5 font-bold text-2xl">Login page</h3>
             <div className="flex mt-10 items-center justify-center font-bold"> <p>Email:</p>
               <input
               className="border-2 border-black border-solid rounded-lg"
               type="email"
               value={email}
               onChange={e=>setEmail(e.target.value)}
               ></input>
               </div>
                   <div className="flex mt-5 items-center justify-center font-bold">
               <p>password:</p>
               <input
               className="border-2 border-black border-solid rounded-lg "
               type="password"
               onChange={e=>setPassword(e.target.value)}
               value={password}></input>
              </div>
              
               <div className='flex justify-center'>
               <button className="flex justify-center w-[250px] bg-slate-100 mt-10 border-2 border-black border-solid rounded-lg font-bold"
               onClick={tohome}
               >Login</button>
               </div>
               <p className="font-medium mt-5 text-black">dont have an account? <button className="text-blue-800" onClick={tosignup}><u >Singup</u></button></p>
            </div>
        </div>
    </>);
}
export default Login;
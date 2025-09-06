import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
function Register() {
    const [name, setName] = useState('')

    const [type, setType] = useState('')
    const [field, setField] = useState('')
    const [address, setAddress] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')

    
    const navigate = useNavigate();
    const submit = async () => {
        try {



            if (password === confirm) {
                const response = await axios.post('http://localhost:5000/Register', {
                    name: name,
                    type: type,
                    field: field,
                    address: address,
                    email: email,
                    password: password
                })

                if (response.status === 201 || response.data.message === 'register saved') {
                    navigate('/Login')
                }

            }
            else {
                alert('password not matched')
            }

        }
        catch (err) {
            if (err.status === 400 || err.data.message === 'already registered') {
                alert('already registered')
            }
            else {
                console.log(err)
            }
        }

    }



    return (<>
        <div className="flex justify-center items-center bg-stone-500">
            <div className="space-y-8 bg-slate-800 h-screen  items-center pt-10 mb-20 w-1/2 text-white">
                <h1 className='font-bold text-2xl flex justify-center '><u>Register as an Institute:</u></h1>
                <p className='font-bold text-lg flex mt-20 ml-8' value={name} onChange={(e) => setName(e.target.value)}>Name of Institute:  <input type="text" className="rounded-lg ml-4 bg-stone-500"></input></p>
                <p className='font-bold text-lg flex ml-8' value={type} onChange={(e) => setType(e.target.value)}>institute type:
                    <select name="type" className='font-bold text-lg flex ml-4 rounded-lg bg-stone-500'>
                        <option value={""}></option>
                        <option value={"private"}>private</option>
                        <option value={"public"}>public</option>
                        <option value={"autonomus"}>autonomus</option>
                        <option value={"university"}>university</option>
                    </select>
                </p>
                <p className='font-bold text-lg flex ml-8 ' value={field} onChange={(e) => setField(e.target.value)}> field of institute:
                    <select name="field" className="ml-4 rounded-lg bg bg-stone-500">xl
                        <option value={""}></option>
                        <option value={"engineering"}>engineering</option>
                        <option value={"medical"}>medical</option>
                        <option value={"business"}>business</option>
                        <option value={"pharmacy"}>pharmacy</option>
                    </select></p>

                <p className='font-bold text-lg flex ml-8' value={address} onChange={(e) => setAddress(e.target.value)}>address: <textarea cols='38' rows='5' className="rounded-xl ml-4 bg-stone-500"></textarea></p>
                <p className='font-bold text-lg flex ml-8' value={email} onChange={(e) => setEmail(e.target.value)} >collage email: <input type="email" className="rounded-xl ml-4 bg-stone-500"></input></p>
                <p className='font-bold text-lg flex ml-8' value={password} onChange={(e) => setPassword(e.target.value)}>set Password: <input type="password" className="rounded-xl ml-4 bg-stone-500"></input></p>
                <p className='font-bold text-lg flex ml-8' value={confirm} onChange={(e) => setConfirm(e.target.value)}>confirm Password: <input type="password" className="rounded-xl ml-4 bg-stone-500"></input></p>
                <button className="bg-white flex justify-self-center items-center w-[300px] justify-center text-black font-bold rounded-lg h-8" onClick={submit}>submit</button>
            </div>
        </div>
    </>);
}
export default Register;
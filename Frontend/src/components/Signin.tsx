import {  useState } from "react"
import BottomWarning from "./auth_components.js/BottomWarning"
import  Button from "./auth_components.js/Button"
import Heading from "./auth_components.js/Heading"
import InputBox from "./auth_components.js/InputBox"
import SubHeading from "./auth_components.js/SubHeading"
import axios from "axios"
import { useNavigate } from "react-router-dom"



function Signin() {
  const [username, setUsername] = useState("");
  const [ password, setPassword] = useState("");
  const navigate = useNavigate();
  return (
    <div className="bg-slate-300 h-screen flex justify-center">
        <div className="flex flex-col justify-center">
      <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4" >
        <Heading label = {"Sign in"}/>
        <SubHeading label={"Enter your credentials to access your account"} />
        <InputBox placeholder="Rajaram@gmail.com" onChange={(e) =>{
          setUsername(e.target.value)
        }} label={"Email"} />
        <InputBox placeholder="123456" onChange={(e) => {
          setPassword(e.target.value)
        }} label={"Password"} />
        <div className="pt-4">
         <Button  onClick ={async () => {
          const response = await axios.post("http://localhost:3000/api/v1/user/signin", {
            username,
            password
          })
          localStorage.setItem("token", response.data.token)
           navigate("/dashboard")
         }} label = {"Sign in"}/>

        </div>
        <BottomWarning label = {"Don't have an account?"} buttonText={"Sign up"} to = {"/signup"}/>

      </div>
      </div>
      
    </div>
  )
}

export default Signin

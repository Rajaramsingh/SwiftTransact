import { useState } from "react"
import BottomWarning from "./auth_components.js/BottomWarning"
import Button from "./auth_components.js/Button"
import Heading from "./auth_components.js/Heading"
import InputBox from "./auth_components.js/InputBox"
import SubHeading from "./auth_components.js/SubHeading"
import { useNavigate } from "react-router-dom"
import axios from "axios"



function Signup() {

  const [firstname, setFirstname] = useState("");
  const [lastname,  setLastname] = useState("");
  const [username,   setUsername] = useState("");
  const [password,   setPassword] = useState("");
  const navigate = useNavigate();
  return (
    <div className="bg-slate-300 h-screen flex justify-center">
      <div className="flex flex-col justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
          <Heading label ={"Sign up"}/>
          <SubHeading label = {"Enter your information to create an account"}/>
          <InputBox onChange={(e) => {
            setFirstname(e.target.value);
          }} placeholder="Rajaram" label={"First Name"}/>
          <InputBox onChange={(e) => {
            setLastname(e.target.value);
          }} placeholder="Singh" label={"Last Name"}/>
          <InputBox onChange = {
            (e) => {
              setUsername(e.target.value);
            }
          } placeholder="Rajaram@gmail.com" label={"Email"}/>
          <InputBox onChange = {(e) => {
            setPassword(e.target.value);
          }} placeholder="123456" label={"Password"}/>

          <div className="pt-4">

            <Button onClick = {async () => {
              const response = await axios.post("http://localhost:3000/api/v1/user/signup", {
                username,
                firstname,
                lastname,
                password
              });
              localStorage.setItem("token", response.data.token)
              navigate("/dashboard")
            }} label={"Sign up"}/>

          </div>

          <BottomWarning label={"Already have an account"} buttonText={"Sign in"} to ={"/signin"}/>


        </div>

      </div>
     
    </div>
  )
}

export default Signup

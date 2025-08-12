import { Link } from "react-router-dom"

type mySpace = {
    label : String,
    buttonText : String,
    to : string

}
function BottomWarning({label, buttonText, to}: mySpace) {
  return (
    <div className="py-2 text-sm flex justify-center">
        <div>
            {label}
        </div>
        <Link className = "pointer underline pl-1 cursor-pointer" to = {to}>
        {buttonText}
        </Link>
      
    </div>
  )
}

export default BottomWarning

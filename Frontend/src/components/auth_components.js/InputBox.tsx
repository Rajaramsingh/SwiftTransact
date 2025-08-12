import type { ChangeEvent } from "react"
type mySpace = {
    label : String,
    placeholder: string,
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  }
function InputBox({label, placeholder,onChange}:mySpace) {
  return (
    <>
    <div className="text-sm font-medium text-left py-2">
      {label}
    </div>
    <input placeholder={placeholder} onChange={onChange} className="w-full px-2 py-1 border rounded border-slate-200" />
    </>
  )
}

export default InputBox

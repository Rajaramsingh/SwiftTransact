
type mySpace = {
    label : String

}
function Heading({label}:mySpace) {
  return (
    <div className="font-bold text-4xl pt-6">
      {label}
    </div>
  )
}

export default Heading

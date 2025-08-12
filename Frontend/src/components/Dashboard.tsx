import Appbar from "./dashboard_com/Appbar"
import { Balance } from "./dashboard_com/Balance"
import Users from "./dashboard_com/Users"


function Dashboard() {
  return (
   <>
   <Appbar/>
   <Balance value = {10000}/>
   <Users/>

   </>
  )
}

export default Dashboard

import MainLayout from "./layouts/MainLayout"
import { TeamPage } from "./pages/TeamPage"
import {Index} from "./pages/Index"
const App = () => {
  return (
   <>
   <MainLayout>
    <Index/>
   </MainLayout>
   </>
  )
}

export default App
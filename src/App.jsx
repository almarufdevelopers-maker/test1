
import HomePage from './index.jsx';


import {BrowserRouter as Routers , Routes , Route} from "react-router-dom"
import SignUp from './SignUp.jsx';
import Tickets from './tickets.jsx';

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<HomePage></HomePage>}></Route>
      <Route path='/tickets' element={<Tickets></Tickets>}></Route>
      <Route path="/signup" element={<SignUp></SignUp>}></Route>

    </Routes>
    
    </>
   
    
   
  );
}

export default App;
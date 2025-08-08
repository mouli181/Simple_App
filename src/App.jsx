import Home from "./components/home";
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Login from "./components/login";
import Register from "./components/register";
import Counter from "./hooks/counter";
import Display from "./hooks/display";
import Input from "./hooks/input";
import Todo from "./hooks/todo";


function App(){
  return(
    <div>
      {/* <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/reg" element={<Register />} />
      </Routes>
      </BrowserRouter> */}
      {/* <Counter />
      <Display />
      <Input /> */}
      {/* <Todo /> */}
      {/* <Input /> */}
      <Display />
    </div>
  );
}

export default App;
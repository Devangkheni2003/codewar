import logo from './logo.svg';
import {Routes,Route} from 'react-router-dom';
import AdminSide from './AdminSide';
import Login from './admin/login';
import UserSide from './Userside';
import Register from './admin/Register';

function App() {
  return (

    <Routes>
      <Route path="/*" element={<UserSide/>} />
      <Route path="/admin/*" element={<AdminSide/>} />
      <Route path="/login" element={<Login/>} /> 
      <Route path="/register" element={<Register/>} /> 
      
    </Routes>
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
  );
}

export default App;

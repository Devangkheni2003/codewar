import React, { useState } from 'react';
import { Navigate,Routes,Route } from "react-router-dom";
import Header from './admin/layout/header';
import Sidebar from './admin/layout/sidebar';
import Footer from './admin/layout/footer';
import Dashboard from './admin/dashboard';
import TutorialList from './admin/tutorial/tutorial_list';
// import TutorialAdd from './admin/tutorial/tutorial_add';
import TutorialAdd from './admin/tutorial/tutorial_add2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import LanguageList from './admin/language/laguage_list';
import Add_book from './admin/book/Add_book';
import Book_list from './admin/book/Book_list';
import Question_list from './admin/question/Question_list';
import Add_Question from './admin/question/Add_question';
import Profile from './admin/profile/profile';
import Profile_edit from './admin/profile/Profile_edit';
import Change_password from './admin/profile/Change_password';
import Settings from './admin/Settings';
import Register from './admin/Register';
import Expert_list from './admin/expert/Expert_list';
import ChatApp from './admin/chat/ChatApp';
import Chatwindow from './admin/new_chat/Chatwindow';
import User_list from './admin/User_list';
import Leaderboard from './admin/Leaderboard';
// import './App.css';

function AdminSide(){

    const [isOpen, setIsopen] = useState(false);
    const [searchValue, setSearchValue] = useState('');
    const ToggleSidebar = () => {
        isOpen === true ? setIsopen(false) : setIsopen(true);
    }
    if (localStorage.getItem("login_admin")) {
    return(
        <>
          <nav className="navbar fixed-top navbar-expand-md navbar-dark bg-dark mb-3">
            <div className="container-fluid">
              <div className="form-inline ml-auto">
                  <button className="btn text-white" onClick={ToggleSidebar} >
                  <FontAwesomeIcon icon={faBars} />
                  </button>
              </div>
              <Header />
            </div>
            </nav>
          <div className="container-fluid" id="main">
            <div className="row row-offcanvas row-offcanvas-left">
            <Sidebar props={isOpen} />
            <Routes>
                <Route path="/dashboard" element={<Dashboard/>} />
                <Route path="/profile" element={<Profile/>} />
                <Route path="/profile/edit" element={<Profile_edit/>} />
                <Route path="/profile/password" element={<Change_password/>} />
                <Route path="/expert" element={<Expert_list/>} />
                <Route path="/tutorial" element={<TutorialList/>} />
                <Route path="/tutorial/add" element={<TutorialAdd/>} />
                <Route path="/tutorial/:id" element={<TutorialAdd/>} />
                <Route path="/languages" element={<LanguageList/>} />
                <Route path='/languages/:id' element={<LanguageList/>} />
                <Route path='/book' element={<Book_list/>} />
                <Route path='/book/add/' element={<Add_book/>} />
                <Route path='/book/:id' element={<Add_book/>} />
                <Route path='/questions' element={<Question_list/>} />
                <Route path='/questions/add' element={<Add_Question/>} />
                <Route path='/questions/:id' element={<Add_Question/>} />
                <Route path='/settings' element={<Settings/>} />
                {/* <Route path='/userchat' element={<ChatApp/>} /> */}
                <Route path='/userchat' element={<Chatwindow/>} />
                <Route path='/users' element={<User_list/>} />
                <Route path="/leaderboard" element={<Leaderboard/>} />
                {/* <Route path='/search' element={<Search_page searchValue={searchValue} />} exact  /> */}

            </Routes>
            </div>
          </div>
            <Footer />
        </>
    );
  } else {
    // console.log(authenticated.length);
    return <Navigate replace to="/login" />;
    // Redirect
  }
}

export default AdminSide;
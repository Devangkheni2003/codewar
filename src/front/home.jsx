import React, { useContext, useEffect, useState } from "react";
import "./Home.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLaptopCode, faQuestion, faQuestionCircle, faTrophy, faUserFriends, faUsers } from "@fortawesome/free-solid-svg-icons";
import CountUp from "react-countup";
import { Link } from "react-router-dom";
import axios from 'axios';
// import {
//   BsFillQuestionCircleFill,
//   BsFillQuestionSquareFill,
// } from "react-icons/bs";
// import { FaUsers, FaUserFriends } from "react-icons/fa";
// import { GiTrophyCup, GiTrophiesShelf } from "react-icons/gi";
// import { MdDeveloperMode } from "react-icons/md";
// import CountUp from "react-countup";
// import home from "../../Assets/home.svg";
// import { loginContext } from "../../Context/LoginContext";

const Home = () => {
  //   const { setIsLoadingState } = useContext(loginContext);

  document.title = "Home | CodeWar";

  useEffect(() => {
    // setIsLoadingState(false);
  }, []);

  const [countdata, setCountdata] = useState([]);

  useEffect(() => {
      getCountData();
  }, [])

  function getCountData() {
      axios.get("http://localhost/codewar/api/dashboard.php/admin").then(function (response) {
          if (response.data != "blank") {
              setCountdata(response.data);
              console.log(response.data);
          }
      })
  }

  return (
      <>
      <div className="container">
        <div className="row text-center m-auto">
          <h1 className="mt-3">A New Way to Learn</h1>
          <p>
            <span>
              CodeWar is the best platform to help you enhance your skills,
              expand your knowledge and prepare for technical interviews.
            </span>
          </p>
          <div>
            <Link className="btn btn-outline-primary rounded-5 m-auto" to={`\signin`}>Create Account</Link>
          </div>
          <div className="container-img">
            <img src={'picture/bg_dashboard.svg'} alt="Home" className="wp"></img>
          </div>
        </div>

      </div>

      <br />
      <br />
      <div className="flip-card-container">
        <div className="flip-card-container1">
          <div className="flip-card">
            <div className="filp-card-front">
              <h2>Questions, Community & Contests</h2>
              <div className="flip-card-1-icon-container">
                <FontAwesomeIcon icon={faQuestionCircle} size="3x" className="text-info" />
                <FontAwesomeIcon icon={faUsers} size="3x" className="text-info ms-2" />
                <FontAwesomeIcon icon={faTrophy} size="3x" className="text-info ms-2" />
              </div>
              <br />
            </div>
            <div className="filp-card-back text-white">
              <p>
                <span>
                  Over 2200 questions for you to practice. Come and join one of
                  the largest tech communities with hundreds of thousands of
                  active users and participate in our contests to challenge
                  yourself and earn rewards.
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="flip-card-container2">
          <div className="flip-card">
            <div className="filp-card-front">
              <h2>Developer</h2>
              <div className="flip-card-1-icon-container">
                <FontAwesomeIcon icon={faLaptopCode} size="3x" className="text-info" />
              </div>
            </div>
            <div className="filp-card-back text-white">
              <p>
                <span>
                  We now support 14 popular coding languages. At our core,
                  CodeWar is about developers. Our powerful development tools
                  such as Playground help you test, debug and even write your
                  own projects online.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="count-up-container">
        <div className="Count-up">
          <h2>
            <FontAwesomeIcon icon={faUserFriends} size="3x" className="text-info" />
          </h2>
          <h1>
            <CountUp start={0} end={countdata.user_count} duration={5} className="h1" />
          </h1>
          <h4>Users</h4>
        </div>
        <div className="Count-up">
          <h2>
            <FontAwesomeIcon icon={faQuestion} size="3x" className="text-info" />
          </h2>
          <h1>
            <CountUp start={0} end={countdata.question_count} duration={20} className="h1" />
          </h1>
          <h4>Questions</h4>
        </div>
        <div className="Count-up">
          <h2>
            <FontAwesomeIcon icon={faTrophy} size="3x" className="text-info" />
          </h2>
          <h1>
            <CountUp start={0} end={countdata.quiz_count} duration={20} className="h1" />
          </h1>
          <h4>Quiz</h4>
        </div>
      </div>
      </>
  );
};

export default Home;

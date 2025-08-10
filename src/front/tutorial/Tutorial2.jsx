import { faChalkboardTeacher } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function Tutorial2() {
    const [tutorial_data, setTutorial_data] = useState([]);
    const [tutorial_Discdata, setTutorial_Discdata] = useState([]);
    const [activeTutorialId, setActiveTutorialId] = useState(null);
    const { tutorialName } = useParams();

    useEffect(() => {
        getTutorialData();
    }, []);

    function getTutorialData() {
        axios.get("http://localhost/codewar/api/tutorial.php/" + tutorialName)
            .then(function (response) {
                if (response.data && response.data !== "blank") {
                    setTutorial_data(response.data);
                    // Set the active tutorial initially
                    if (response.data.length > 0) {
                        setActiveTutorialId(response.data[0].id);
                        fetchTutorialDescription(response.data[0].id);
                    }
                }
            })
            .catch(function (error) {
                console.error("Error fetching tutorial data:", error);
            });
    }

    function fetchTutorialDescription(tutorialId) {
        axios.get(`http://localhost/codewar/api/tutorial.php/${tutorialName}/${tutorialId}`)
            .then(function (response) {
                if (response.data && response.data !== "blank") {
                    setTutorial_Discdata(response.data);
                }
            })
            .catch(function (error) {
                console.error("Error fetching tutorial description:", error);
            });
    }

    function handleTutorialClick(tutorialId) {
        setActiveTutorialId(tutorialId);
        fetchTutorialDescription(tutorialId);
    }

    // Function to render HTML content safely
    function renderHTML(html) {
        return { __html: html };
    }

    return (
        <>
            <div className="container-fluid my-4">
                <div className="row">
                    <div className="col-3">
                        <ul className="list-group">
                            {tutorial_data &&
                            tutorial_data.map((tot_val, tot_key) => (
                                tot_val != null ?
                                <li key={tot_key} className={"list-group-item" + (tot_val.id === activeTutorialId ? " active_tutorial" : "")}>
                                    <span onClick={() => handleTutorialClick(tot_val.id)}>{tot_val.name}</span>
                                </li>
                                :
                                ''
                            ))}
                        </ul>
                    </div>
                    <div className="col-9">
                        <div className="container">
                            {tutorial_Discdata.map((tot_val, tot_key) => (
                                <div key={tot_key} className="list-group-item" dangerouslySetInnerHTML={renderHTML(tot_val.description)} />
                            ))}
                        </div>
                    </div>
                    <div class="col-3">
                        <div className="text-center">
                            {!localStorage.getItem('login_user') ?
                                <button type="button" data-bs-toggle="modal" data-bs-target="#userLogin" className="btn btn-info"><FontAwesomeIcon icon={faChalkboardTeacher} /> Ask Any Query to Expert</button>
                                :
                                <Link to={'/expert/' + tutorialName} >
                                    <button className="btn btn-info"><FontAwesomeIcon icon={faChalkboardTeacher} /> Ask Any Query to Expert</button>
                                </Link>
                            }
                        </div>
                    </div>
                </div>
            </div>
            <hr />

        </>
    );
}

export default Tutorial2;

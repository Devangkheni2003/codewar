import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../App.css';

function Leaderboard() {

    const [achievedata, setAchievedata] = useState([]);
    const [languages, setLanguages] = useState([]);
    const [error, setError] = useState(null);
    const [activeId, setActiveId] = useState(null);
    const [activeName, setActiveName] = useState(null);

    useEffect(() => {
        getLanguageData();
    }, []);

    function getLanguageData() {
        axios.get(`http://localhost/codewar/api/languages.php/front`)
            .then(function (response) {
                if (response.data !== "blank") {
                    setLanguages(response.data);
                    setActiveId(response.data[0].id);
                    achieveData(response.data[0].id);
                    setActiveName(response.data[0].name);
                }
            })
            .catch(function (error) {
                setError(error.message);
            });
    }

    function achieveData(language_id) {
        axios.get(`http://localhost/codewar/api/achievement.php/admin/${language_id}`)
            .then(function (response) {
                setAchievedata(response.data);
            })
            .catch(function (error) {
                setError(error.message);
            });
    }

    return (
        <>
            <div className='col-md-9 col-lg-10 '>
                <div className='container mt-5 pt-3'>
                    <div className='row justify-content-center'>
                        {languages &&
                            languages.map((language) => (
                                <div className='col-2 mt-2 w-auto' key={language.id}>
                                    <button className={`btn btn-outline-secondary rounded-5 px-4 ${language.id === activeId ? "achieve_active" : ""}`} onClick={() => { setActiveId(language.id); setActiveName(language.name); achieveData(language.id); }}>{language.name}</button>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <br />
                <div className='leader_body'>
                    <div className='leader_main'>
                        <div id="leader_header">
                            <h1>Top scored users of {activeName}</h1>
                            {/* <button className="share">
                                <i className="ph ph-share-network"></i>
                            </button> */}
                        </div>
                        {error && <div className="alert alert-danger">{error}</div>} {/* Display error if exists */}
                        <div className='' >
                            <div id="leaderboard">
                                <div className="ribbon"></div>

                                <table>
                                    {achievedata &&
                                        achievedata.map((achieve, key) => (
                                            achieve !== "blank" ?
                                                <tr key={key}>
                                                    <td className="number">{key + 1}</td>
                                                    <td className="name">{achieve.username}</td>
                                                    <td className="points">
                                                        {key == 0 &&
                                                            <img className="gold-medal" src="/picture/1st.png" alt="gold medal" />
                                                        }
                                                        {achieve.score}
                                                    </td>
                                                </tr>
                                                :
                                                <tr key="no-data"><td colSpan={3}>No data found!</td></tr>
                                        ))
                                    }
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default Leaderboard;

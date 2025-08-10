import './Tutorial.css';
import Tutorial_sidebar from './Tutorial_sidebar.js';


const Tutorial = () => {

    const startLearningButtonStyle = {
        fontSize: '18px',
        paddingLeft: '25px',
        paddingRight: '25px',
        fontFamily: 'Source Sans Pro, sans-serif',
        marginTop: '6px'
    };


    return (
        <>
            <Tutorial_sidebar/>
            <div className='w3-main w3-light-grey body' id='belowtopnav' style={{ marginLeft: '250px' }}>
                <div className='w3-row w3-white'>
                    <div className='w3-col l12 m12' id='main'>
                        <div id='mainLeaderboard'>
                            <div id="adngin-main_leaderboard-0"></div>
                        </div>
                        <h1>C <span className="color_h1">Tutorial</span></h1>
                        <div className="w3-clear nextprev">
                            <a className="w3-left w3-btn">&#10094; Home</a>
                            <a className="w3-right w3-btn">Next &#10095;</a>
                        </div>
                        <div className="w3-panel w3-info intro">
                            <h2>Learn C</h2>
                            <p>C is a general-purpose programming language, developed in 1972, and still
                                quite popular.</p>
                            <p>C is very powerful; it has been used to develop operating systems, databases, applications, etc.</p>
                            <a className="w3-btn w3-margin-bottom"
                                style={startLearningButtonStyle}>Start
                                learning C now &raquo;</a>
                        </div>
                        <hr />
                        <div className="w3-example">
                            <h3>Example</h3>
                            <div className="w3-code notranslate javaHigh">
                                #include &lt;stdio.h&gt;<br /><br />int main() &#123;<br />&nbsp; printf(&quot;Hello World!&quot;);<br />&nbsp;
                                return 0;<br />&#125;
                            </div>
                            <a target="_blank" className="w3-btn w3-margin-bottom" href="tryc4c57.html?filename=demo_helloworld">Try it Yourself &raquo;</a>
                        </div>
                        <br />
                        <div className="w3-clear nextprev">
                            <a className="w3-left w3-btn" href="https://www.w3schools.com/default.asp">&#10094; Home</a>
                            <a className="w3-right w3-btn" href="c_intro.html">Next &#10095;</a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Tutorial;
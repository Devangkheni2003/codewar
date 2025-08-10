import { useState } from 'react';
import './Tutorial.css';

const Tutorial_sidebar = () => {

    return (
        <>
            <div className='body'>
                <div className='w3-sidebar w3-collapse' id='sidenav'>
                    <div id='leftmenuinner'>
                        <div id='leftmenuinnerinner'>

                            <h2 className="left"><span className="left_h2">C</span> Tutorial</h2>

                            
                            <a target="_top" href="index-2.html">C HOME</a>
                            <a target="_top" href="c_intro.html">C Intro</a>
                            
                            <div className="tut_overview">
                                <a target="_top" href="c_booleans.html">Booleans</a>
                                <a target="_top" href="c_booleans_reallife.html">Real-Life Examples</a>
                            </div>
                            <a target="_top" href="c_conditions.html">C If...Else</a>
                           

                            
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Tutorial_sidebar;
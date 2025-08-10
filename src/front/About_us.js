import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function About_us() {
    return (
        <>
            <div className="container">
                <div className="pb-4 pt_4 bg_about">
                    <div className="top_about">
                        About Us
                    </div>
                    <span className="top_about_inner">
                        We are here to provide flexible and effective learning of coding
                    </span>
                </div>
                <div className="bg-dark text-center pt-4 mt-4">
                    <h1>
                        OUR PURPOSE
                    </h1>
                    <p>
                        At CodeWar, our goal is to let programmers keep on improving their coding skills by solving the World's most challenging problems, learn new concepts, and get inspired by the best developers.  </p>

                </div>
                <hr />
                <div className="bg-dark text-center pt-4 mt-5">
                    <h1>
                        Tutorials
                    </h1>
                    <p>
                        CodeWar has free programming tutorials covering PHP, HTML, Javascript and much more. Our tutorials introduce you to the language by explaining what the language does, when and why you would want to use it and the fundamentals you need to get started. Many tutorials skip over the what and the why and go straight to coding syntax and concepts. We feel you must understand why you would choose this language to better help you understand the big picture. As a beginner, it is easy to get overwhelmed by all of the languages, but knowing what each does and where it fits will begin to paint a simple picture of the development landscape.</p>

                </div>
                <hr />
                <div className="bg-dark text-center pt-4 mt-5">
                    <h1>
                        Training
                    </h1>
                    <p>
                        Our training section comprises of suggestions for advanced training on every topic important to you. Code Conquest focuses on the beginner programmer, but our visitors have varying degrees of experience, that’s why we created the code training area. It allows us to provide our recommendations for learning more advanced topics. For example, PHP and MySQL Development has many advanced topics. Since we can’t cover them all, we provide recommendations to Books, Premium(Paid) Online Training and other resources, both free and paid that will teach advanced concepts.</p>

                </div>
                <hr />
                <div className="bg-dark text-center pt-4 mt-5">
                    <h1>
                        The Team
                    </h1>
                    <p>
                        Code Conquest currently employs a team of dedicated writers and researchers to provide the best content available for beginning programmers. If you would like to join our team, please contact us.</p>

                </div>
                <hr />
                <div className="bg-dark pt_4 mt-5 text-white text-center">
                    <h1 >
                        WE’RE PROUD TO TEACHING THE BEST PROGRAMMING LANGUAGES.
                    </h1>
                    <p>
                        The world’s top developers trust us to deliver its most important assets: tutorial and trainng threw mcqs. We’re honored to having latest data of these best languages.
                    </p>
                    <div className="pb-5 pt-3 row">
                        <div className="col-3">
                            <img src='/picture/php.png' width="200px" className="lan_width" />
                        </div>
                        <div className="col-3">
                            <img src='/picture/python.jpg' width="200px" className="lan_width"  />
                        </div>
                        {/* <div className="col">
                            <img src='/picture/html.png' width="200px" />
                        </div> */}
                        <div className="col-3">
                            <img src='/picture/java.png' width="200px" height="200px" className="lan_width"  />
                        </div>
                        <div className="col-3">
                            <img src='/picture/C++.png' width="200px" className="lan_width"  />
                        </div>
                        {/* <div className="col-2">
                            <img src='/picture/python.jpg' width="220px" />
                        </div> */}
                    </div>
                </div>
                <hr />
            </div>



        </>
    );
}

export default About_us;

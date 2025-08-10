import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, NavLink, useParams } from 'react-router-dom';
import './Profile.css'
function Profile_view() {

    let login_user = JSON.parse(localStorage.getItem("login_user"));

    return (
        <>
            <div className="edit_profile_body py-5">
                <div className="sign_in_main bg-white">
                    <div id="">
                        <div id="">
                            <div id="content">
                                <img id="avatar" width="100" height="100" src="/picture/user.png" alt="Brad Pitt" />
                                <svg width="142px" height="142px" viewBox="0 0 24 24" fill="none" id="avatar-svg">
                                    <defs>
                                        <linearGradient id="AvatarGradient">
                                            <stop offset="5%" stop-color="#AEDD9A" />
                                            <stop offset="95%" stop-color="#44B973" />
                                        </linearGradient>
                                    </defs>
                                    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C14.8273 3 17.35 4.30367 19 6.34267" stroke="url(#AvatarGradient)" stroke-width="0.5" stroke-linecap="round"></path>
                                </svg>
                                <p id="user-name">{login_user.user_name}</p>
                                <p className='text-dark'>{login_user.email}</p>
                                {/* <div id="user-general-values">
                            <p className="pointer">
                                <span>0</span>
                                <span>Level</span>
                            </p>
                            <div className="line"></div>
                            <p className="pointer">
                                <span>231</span>
                                <span>Posts</span>
                            </p>
                        </div> */}
                                <div id="group-btn">
                                    <NavLink to={`/profile/edit`} className="btn btn-success rounded-5" id="follow-btn">Edit Profile</NavLink>
                                </div>
                                <div id="group-btn">
                                    <NavLink to={`/acheivement`} className="btn btn-success rounded-5" id="follow-btn">My Achievement</NavLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Profile_view;
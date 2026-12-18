import React, { useEffect } from 'react'
import Styles from "../../Styles/Skills/Skillherosection.module.css";
import heroimage from "../../assets/Skill/laptop.png";
import html from "../../assets/Skill/htmllogo.png";
import css from "../../assets/Skill/csslogo.png";
import js from "../../assets/Skill/jslogo.png";
import react from "../../assets/Skill/reactlogo.png";
import bootstrap from "../../assets/Skill/bootstraplogo.png";
import node from "../../assets/Skill/nodejslogo.png";
import express from "../../assets/Skill/expresslogo.png";
import restapi from "../../assets/Skill/restapilogo.png";
import jwtauth from "../../assets/Skill/jwtlogo.png";
import mongodb from "../../assets/Skill/mongodblogo.png";
import reduxtool from "../../assets/Skill/reduxtoolkitlogo.png";
import { Link } from 'react-router';
import Aos from 'aos';

const Skillherosection = () => {

    return (
        <>
            <section style={{ backgroundColor: "#F5F5FE" }}>
                <div className="container pt-5">
                    <div className="row">
                        <div className="col-lg-5 col-md-6 col-sm-12 col-12 ">
                            <ul className='ps-3'>
                                <li className={`${Styles.sectionintro}`} data-aos="zoom-in">MY SKILLS</li>
                            </ul>
                            <p className={`${Styles.intro} mb-0`} data-aos="fade-right">Technologies I use </p>
                            <p className={`${Styles.intro} mb-0`} data-aos="fade-left">to build <span style={{ color: "#5B36F1" }}>digital</span> </p>
                            <p className={`${Styles.intro}`} data-aos="fade-right"><span style={{ color: "#5B36F1" }}>solutions.</span> </p>
                            <p className={`${Styles.description} text-muted mt-2`} data-aos="fade-left">I enjoy turning ideas into real-world, scalable and user-friendly web applicationa using modern technologies.</p>
                            <div className='mt-5 d-flex align-items-center'>
                                <Link to={"#"} className='text-black' data-aos="zoom-in">
                                    <span className={`${Styles.social_icons}`}><i className="bi bi-linkedin"></i></span>
                                </Link>
                                <Link to={"#"} className='text-black' data-aos="zoom-in">
                                    <span className={`${Styles.social_icons}`}><i className="bi bi-github"></i></span>
                                </Link>
                                <Link to={"#"} className='text-black' data-aos="zoom-in">
                                    <span className={`${Styles.social_icons}`}><i className="bi bi-instagram"></i></span>
                                </Link>
                                <Link to={"#"} className='text-black' data-aos="zoom-in">
                                    <span className={`${Styles.social_icons}`}><i class="bi bi-whatsapp"></i></span>
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-6 col-sm-12 col-12">
                            <div>
                                <img src={heroimage} alt="image" className={`${Styles.laptop_img}`} data-aos="zoom-in"/>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TECHNICAL SKILLS SECTION */}

            <section className="mt-0 pb-5" style={{ backgroundColor: "#F5F5FE" }}>
                <div className={`container bg-white ${Styles.technical_skills}`}>

                    <div className="row pt-3">
                        <div className={`${Styles.section_title}`}>
                            <div className="row">
                                <div className="col-lg-1 col-md-2 col-2 d-flex flex-column justify-content-center text-center">
                                    <span data-aos="fade-right"><i className={`bi bi-code-slash ${Styles.icon} `}></i></span>
                                </div>
                                <div className="col-lg-11 col-md-10 col-10 d-flex flex-column justify-content-center">
                                    <span className={`${Styles.section_name} mb-0`} data-aos="fade-left">Techincal Skills</span>
                                    <p className={`${Styles.section_description} text-muted mb-0`} data-aos="fade-left">Technologies and tools i use to build amazing applications</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className={`${Styles.skill_card} mb-3`} data-aos="zoom-in">
                                <p className='mb-4'><span><i className={`bi bi-globe ${Styles.icon2} me-2`}></i></span> <span className={`${Styles.card_name}`}>Frontend Development</span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={html} alt="image" /><span className={`${Styles.skill_name}`}>HTML5</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "95%" }}></span>
                                </span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={css} alt="image" /><span className={`${Styles.skill_name}`}>CSS3</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "90%" }}></span>
                                </span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={js} alt="image" /><span className={`${Styles.skill_name}`}>JavaScript</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "90%" }}></span>
                                </span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={react} alt="image" /><span className={`${Styles.skill_name}`}>React.js</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "85%" }}></span>
                                </span></p>
                                <p className='d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={bootstrap} alt="image" /><span className={`${Styles.skill_name}`}>Bootstrap</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "80%" }}></span>
                                </span></p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className={`${Styles.skill_card} mb-3`} data-aos="zoom-in">
                                <p className='mb-4'><span><i className={`bi bi-hdd-rack ${Styles.icon2} me-2`}></i></span> <span className={`${Styles.card_name}`}>Backend Development</span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={node} alt="image" /><span className={`${Styles.skill_name}`}>Node.js</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "85%" }}></span>
                                </span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={express} alt="image" /><span className={`${Styles.skill_name}`}>Express.js</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "85%" }}></span>
                                </span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={restapi} alt="image" /><span className={`${Styles.skill_name}`}>REST APIs</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "80%" }}></span>
                                </span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={jwtauth} alt="image" /><span className={`${Styles.skill_name}`}>JWT Authentication</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "75%" }}></span>
                                </span></p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4 col-sm-12">
                            <div className={`${Styles.skill_card_two} mb-3`} data-aos="zoom-in">
                                <p className='mb-4'><span><i className={`bi bi-database ${Styles.icon2} me-2`}></i></span> <span className={`${Styles.card_name}`}>Database</span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={mongodb} alt="image" /><span className={`${Styles.skill_name}`}>MongoDB</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "85%" }}></span>
                                </span></p>
                            </div>
                            <div className={`${Styles.skill_card_two} mb-3`} data-aos="zoom-in">
                                <p className='mb-4'><span><i className={`bi bi-box ${Styles.icon2} me-2`}></i></span> <span className={`${Styles.card_name}`}>State Management</span></p>
                                <p className='mb-3 d-flex align-items-center'><img className={`${Styles.logo_image} me-1 ms-2`} src={reduxtool} alt="image" /><span className={`${Styles.skill_name}`}>Redux Toolkit</span><span className=" ms-4 progress w-100" style={{ height: "6px" }} role="progressbar" aria-label="Basic example" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
                                    <span className="progress-bar" style={{ width: "80%" }}></span>
                                </span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Skillherosection;
import Styles from "../../Styles/Skills/Skilldetail.module.css";
import git from "../../assets/Skill/platforms/git.png";
import github from "../../assets/Skill/platforms/github.png";
import vscode from "../../assets/Skill/platforms/vscode.png";
import postman from "../../assets/Skill/platforms/postman.png";
import netlify from "../../assets/Skill/platforms/netlify.png";
import npmlogo from "../../assets/Skill/platforms/npm.png";
import vitelogo from "../../assets/Skill/platforms/vite2.jpg";
import mongodbatlas from "../../assets/Skill/platforms/MongodbAtlas.png";
import reactlogo from "../../assets/homepage/react.png";
import render from "../../assets/Skill/platforms/render.png";

const Skilldetail = () => {

    const skills = [
        { name: "Frontend", percentage: 90 },
        { name: "Backend", percentage: 80 },
        { name: "Database", percentage: 80 },
        { name: "Tools", percentage: 80 },
        { name: "Problem Solving", percentage: 75 },
    ];

    return (
        <>

            {/* TOOLS AND PLATFORMS */}

            <section style={{ backgroundColor: "#F5F5FE" }} className="pb-4">
                <div className={`container bg-white ${Styles.section_card}`}>
                    <div className="row pt-3">
                        <div className={`${Styles.section_title}`}>
                            <div className="row">
                                <div className="col-lg-1 col-2 d-flex flex-column justify-content-center text-center">
                                    <span data-aos="fade-right"><i className={`bi bi-tools ${Styles.icon} `}></i></span>
                                </div>
                                <div className={`col-lg-11 col-10 d-flex flex-column justify-content-center ${Styles.section_parent}`}>
                                    <span className={`${Styles.section_name} mb-0`} data-aos="fade-left">Tools & Platforms</span>
                                    <p className={`${Styles.section_description} text-muted mb-0`} data-aos="fade-left">Tools and platforms that help me build efficiently</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className=" ps-5 pe-5 pb-1">
                            <img src={git} alt="image" className={`${Styles.toolicon} me-5 mb-2`} data-aos="flip-left" />
                            <img src={github} alt="image" className={`${Styles.toolicontwo} me-5 mb-2`} data-aos="flip-left" />
                            <img src={vscode} alt="image" className={`${Styles.toolicon} me-5 mb-2`} data-aos="flip-left" />
                            <img src={postman} alt="image" className={`${Styles.toolicontwo} me-5 mb-2`} data-aos="flip-left" />
                            <img src={netlify} alt="image" className={`${Styles.toolicon} me-5 mb-2`} data-aos="flip-left" />
                            <img src={npmlogo} alt="image" className={`${Styles.toolicontwo} me-5 mb-2`} data-aos="flip-left" />
                            <img src={vitelogo} alt="image" className={`${Styles.toolicon} me-5 mb-2`} data-aos="flip-left" />
                            <img src={mongodbatlas} alt="image" className={`${Styles.toolicontwo} me-5 mb-2`} data-aos="flip-left" />
                            <img src={reactlogo} alt="image" className={`${Styles.toolicon} me-5 mb-2`} data-aos="flip-left" />
                            <img src={render} alt="image" className={`${Styles.toolicontwo} me-5 mb-2`} data-aos="flip-left" />
                        </div>
                    </div>
                </div>

                {/* PROFICIENCY OVERVIEW */}

                <div className={`container bg-white ${Styles.section_card} mt-4`}>
                    <div className="row pt-3">
                        <div className={`${Styles.section_title}`}>
                            <div className="row">
                                <div className="col-lg-1 col-2 d-flex flex-column justify-content-center text-center">
                                    <span data-aos="fade-right"><i className={`bi bi-bar-chart-line-fill ${Styles.icon}`}></i></span>
                                </div>
                                <div className={`col-lg-11 col-10 d-flex flex-column justify-content-center ${Styles.section_parent}`}>
                                    <span className={`${Styles.section_name} mb-0`} data-aos="fade-left">Proficiency Overview</span>
                                    <p className={`${Styles.section_description} text-muted mb-0`} data-aos="fade-left">My overall proficiency in key areas</p>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="row mt-3">
                        {skills.map((skill, index) => {
                            const circumference = 2 * Math.PI * 50;

                            const offset =
                                circumference -
                                (skill.percentage / 100) * circumference;

                            return (
                                <div
                                    className="col-lg-2 col-md-3 col-sm-6 d-flex justify-content-center mb-4"
                                    key={index}
                                >
                                    <div className={Styles.progress_card}>
                                        <div className={Styles.progress_circle} data-aos="zoom-in-up">
                                            <svg viewBox="0 0 120 120">

                                                <circle
                                                    cx="60"
                                                    cy="60"
                                                    r="50"
                                                    className={Styles.progress_bg}
                                                />

                                                <circle
                                                    cx="60"
                                                    cy="60"
                                                    r="50"
                                                    className={Styles.progress_value}
                                                    strokeDasharray={circumference}
                                                    strokeDashoffset={offset}
                                                />

                                            </svg>

                                            <span>{skill.percentage}%</span>
                                        </div>

                                        <h6 data-aos="zoom-in-left">{skill.name}</h6>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* SOFT SKILLS */}

                <div className={`container bg-white mt-4 ${Styles.section_card}`}>
                    <div className="row pt-3">
                        <div className={`${Styles.section_title}`}>
                            <div className="row">
                                <div className="col-lg-1 col-2 d-flex flex-column justify-content-center text-center">
                                    <span data-aos="fade-right"><i className={`bi bi-people-fill ${Styles.icon}`}></i></span>
                                </div>
                                <div className={`col-lg-11 col-10 d-flex flex-column justify-content-center ${Styles.section_parent}`}>
                                    <span className={`${Styles.section_name} mb-0`} data-aos="fade-left">Soft Skills</span>
                                    <p className={`${Styles.section_description} text-muted mb-0`} data-aos="fade-left">Skills that help me work and grow as a developer</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-3 ms-3 me-3 ">
                        <div className="col-lg-2 mb-2">
                            <div className={` ${Styles.soft_skill_box} mb-2`} data-aos="zoom-in-up">

                                <div className="row py-3">
                                    <div className="col-4 d-flex justify-content-center align-items-center">
                                        <span><i className={`bi bi-lightbulb ${Styles.skill_icon} ms-4`}></i></span>
                                    </div>
                                    <div className="col-8">
                                        <p className={`mb-0 ${Styles.soft_skill_name}`}>Problem <br /> Solving</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 mb-2">
                            <div className={` ${Styles.soft_skill_box} mb-2`} data-aos="zoom-in-up">

                                <div className="row py-3">
                                    <div className="col-4 d-flex justify-content-center align-items-center">
                                        <span><i className={`bi bi-diagram-3 ${Styles.skill_icon} ms-4`} style={{ color: "#D71D84" }}></i></span>
                                    </div>
                                    <div className="col-8 align-content-center">
                                        <p className={`mb-0 ${Styles.soft_skill_name}`}>Logical <br /> Thinking</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 mb-2">
                            <div className={` ${Styles.soft_skill_box} mb-2`} data-aos="zoom-in-up">

                                <div className="row py-3">
                                    <div className="col-4 d-flex justify-content-center align-items-center">
                                        <span><i className={`bi bi-people ${Styles.skill_icon} ms-4`}></i></span>
                                    </div>
                                    <div className="col-8 align-content-center">
                                        <p className={`mb-0 ${Styles.soft_skill_name}`}>Team <br /> Collaboration</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 mb-2">
                            <div className={` ${Styles.soft_skill_box} mb-2`} data-aos="zoom-in-up">

                                <div className="row py-3">
                                    <div className="col-4 d-flex justify-content-center align-items-center">
                                        <span><i className={`bi bi-clock ${Styles.skill_icon} ms-4`} style={{ color: "#521FDA" }}></i></span>
                                    </div>
                                    <div className="col-8 align-content-center">
                                        <p className={`mb-0 ${Styles.soft_skill_name}`}>Time <br /> Management</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 mb-2">
                            <div className={` ${Styles.soft_skill_box} mb-2`} data-aos="zoom-in-up">

                                <div className={`row py-3 ${Styles.soft_skill_content}`}>
                                    <div className="col-4 d-flex justify-content-center align-items-center">
                                        <span><i className={`bi bi-shuffle ${Styles.skill_icon} ms-4`} style={{ color: "#8D47FB" }}></i></span>
                                    </div>
                                    <div className="col-8 align-content-center">
                                        <p className={`mb-0 ${Styles.soft_skill_name}`}>Adaptability</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-2 mb-2">
                            <div className={` ${Styles.soft_skill_box} mb-2`} data-aos="zoom-in-up">

                                <div className="row py-3">
                                    <div className="col-4 d-flex justify-content-center align-items-center">
                                        <span><i className={`bi bi-book ${Styles.skill_icon} ms-4`} style={{ color: "#713DF0" }}></i></span>
                                    </div>
                                    <div className="col-8 align-content-center">
                                        <p className={`mb-0 ${Styles.soft_skill_name}`}>Continuous <br /> Learning</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FOOTER */}

                <div className={`container bg-white mt-4 ${Styles.section_card}`} data-aos="zoom-in-up">
                    <div className="p-4">
                        <div className="row">
                            <div className="col-lg-1 col-md-2 text-center align-content-center mb-2">
                                <span className={`${Styles.footer_logo}`}><i className="bi bi-rocket-takeoff-fill"></i></span>
                            </div>
                            <div className="col-lg-7 col-md-6 mb-2">
                                <span className={`${Styles.footer_heading}`}>Always learning. Always building.</span> <br />
                                <span className={`${Styles.footer_description} text-muted`}>I'm constantly improving my skills and exploring new Technologies to build better and impactful solutions.</span>
                            </div>
                            <div className="col-lg-3 col-md-4 text-center align-content-center mb-2">
                                
                                <button className={`${Styles.contact_btn}`}>Let's Connect <span className={`${Styles.arrow}`}><i className="bi bi-arrow-up-right"></i></span></button>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
        </>
    )
}

export default Skilldetail;
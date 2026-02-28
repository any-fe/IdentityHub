import { NavLink } from 'react-router-dom';
import logo from '../assets/images/header-logo.png';
import dashboardImg from '../assets/images/productivity.png';
import firstSectionImg1 from '../assets/images/CardImg1.png';
import firstSectionImg2 from '../assets/images/card2img.png';
import firstSectionImg3 from '../assets/images/CardImg3.png';
import firstSectionImg4 from '../assets/images/CardImg4.png';
import featureImg1 from '../assets/images/section-logo1.png';
import featureImg2 from '../assets/images/section-logo2.png';
import featureImg3 from '../assets/images/section-logo3.png';
import serviceImg from '../assets/images/arrow-right-01.png';
import groupImg from '../assets/images/Group1000005946.png';
import groupImg2 from '../assets/images/Group2.png';
import corectImg from '../assets/images/checkmark-circle-01.png';
import corectImg2 from '../assets/images/checkmark-circle-green-01.png';
import group3Img from '../assets/images/Group3000005947.png';
import gruopt4Img from '../assets/images/Group6000005946.png';
import groupImg4 from '../assets/images/Group8000005946.png';
import gruptCheckmarkImg from '../assets/images/checkmack.png';
import FrameImg from '../assets/images/Frame58.png';
import PicImg from '../assets/images/Pic.png';
import NavPrevLeft from '../assets/images/Frame1618871091.png';
import NavPrevRight from '../assets/images/Frame1618871093.png';
import PagnitionImg from '../assets/images/Pagination.png';
import LineImg from '../assets/images/line.png';
import ComunityIcon1 from '../assets/images/Communityicon.png';
import ComunityIcon2 from '../assets/images/Communityicon1.png';
import ComunityIcon3 from '../assets/images/Communityicon2.png';
import ComunityIcon4 from '../assets/images/Communityicon3.png';
import './index.css';

const index = () => {
    return (
        <div>
            {/* Navbar */}
            <div className="main">
                <div className="container">
                    <header className='header mt-3'>
                        <nav>
                            <div className="container-fluid">
                                <div className="header-innner d-flex align-items-center justify-content-between">
                                    <NavLink to="/">
                                        <img src={logo} alt="logo" className="logo" />
                                    </NavLink>

                                    <div className="nav-links d-flex align-items-center justify-content-center gap-4">
                                        <NavLink to="#" className="header-navlink">Services</NavLink>
                                        <NavLink to="#" className="header-navlink">Features</NavLink>
                                        <NavLink to="#" className="header-navlink">Pricing</NavLink>
                                        <NavLink to="#" className="header-navlink">Partners</NavLink>
                                        <NavLink to="#" className="header-navlink">About us</NavLink>
                                    </div>
                                    <div>
                                        <button className="navbar-button">Start free trial</button>
                                    </div>
                                </div>
                            </div>
                        </nav>
                    </header>
                </div>
            </div>


            {/* first section */}
            <section className="hero-section">
                <div className="container text-center">
                    <div className="hero-inner mt-5 pt-5">
                        <button className="data-button">Secure your data</button>
                        <h1 className="hero-title mt-2">
                            Identity-hub is a better way to <br />
                            <span className="privacy-underline">achieve privacy</span>
                        </h1>
                        <p className="hero-description mt-3">
                            Make your data invisible by generating unlimited identities. The next-level in <br /> privacy protection for online and travel.
                        </p>
                        <div className="hero-actions mt-4">
                            <button className="button-action">Start free trial</button>
                            <button className="action-button ms-3">Use It Now</button>
                        </div>

                        <div className="container">
                            <div className="box-fist-sec d-flex justify-content-center align-items-center ">

                                <div id='first-sec-left' className="fist-section-card d-flex justify-content-center align-items-center">
                                    <img className='first-section-image' src={firstSectionImg1} alt="Card 1" />
                                    <p className='first-section-text mt-3'>One-time passcode <br /> Kas3345-r32</p>

                                </div>

                                <div className='dashboard-box'>
                                    <img className="dashboard-image" src={dashboardImg} alt="Dashboard" />
                                </div>

                                <div id='first-sec-right' className="fist-section-card d-flex justify-content-center align-items-center">
                                    <img className='first-section-image' src={firstSectionImg3} alt="Card 1" />
                                    <p className='first-section-text mt-3 ms-2'>Phone numbers<br /> +1 (456) 453-3456</p>
                                </div>

                            </div>

                            <div id='first-card-box' className='fisrt-section-card d-flex justify-content-center align-items-center'>
                                <div id='first-card-box-left' className="fist-section-card d-flex justify-content-center align-items-center">
                                    <img className='first-section-image' src={firstSectionImg2} alt="Card 1" />
                                    <p className='first-section-text mt-3 ms-2'>One-time passcode <br /> Kas3345-r32</p>

                                </div>

                                <div id='first-card-box-right' className="fist-section-card d-flex justify-content-center align-items-center">
                                    <img className='first-section-image' src={firstSectionImg4} alt="Card 1" />
                                    <p className='first-section-text mt-3 ms-2'>One-time passcode <br /> Kas3345-r32</p>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>


            {/* second section */}

            <section className="services-section" id="services">
                <div className="container">
                    <div className="text-center mb-5 mt-5 pt-5">
                        <button className="second-section-button">Services</button>
                        <h2 className="section-title">
                            See our services for <br />
                            secure your <span className="section-title-span">Data</span>
                        </h2>
                        <p className="second-section-subtext text-center">
                            Make your data invisible by generating unlimited identities. The <br /> next-level in privacy protection for online and travel.
                        </p>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="service-card">
                                <img className='service-logo mt-2' src={featureImg1} alt="Feature1" />
                                <h3 className="service-title mt-3">Personal Information <br /> removal</h3>
                                <p className="service-subtext mt-2">Lets users quickly find answers to their <br /> questions without having to search <br /> through multiple sources.</p>
                                <a href="#" className="service-link">Explore More <span className='service-span'><img className='service-arrow' src={serviceImg} alt="Arrow" /></span></a>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="service-card">
                                <img className='service-logo mt-2' src={featureImg2} alt="Feature2" />
                                <h3 className="service-title mt-3">Cloaking Alias <br /> Profiles</h3>
                                <p className="service-subtext mt-2">Lets users quickly find answers to their <br /> questions without having to search <br /> through multiple sources.</p>
                                <a href="#" className="service-link">Explore More <span className='service-span'><img className='service-arrow' src={serviceImg} alt="Arrow" /></span></a>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="service-card">
                                <img className='service-logo mt-2' src={featureImg3} alt="Feature3" />
                                <h3 className="service-title mt-3">Virtual identities <br /> Security</h3>
                                <p className="service-subtext mt-2">Lets users quickly find answers to their <br /> questions without having to search <br /> through multiple sources.</p>
                                <a href="#" className="service-link">Explore More <span className='service-span'><img className='service-arrow' src={serviceImg} alt="Arrow" /></span></a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* third section */}

            <section className="features-section" id="features">
                <div className="container">
                    <div className="text-center mb-5">
                        <button className="second-section-button">Features</button>
                        <h2 className="section-title mt-1">Why <span className="section-title-span">choose</span> us</h2>
                        <p className="section-descrption">We are the only service that provides all 3 services as <br /> a packaged service</p>
                    </div>
                    <div className="feature-list">
                        <div className="feature-item">
                            <div className="row align-items-center">
                                <div className="col-md-7 d-flex align-items-center">
                                    <div>
                                        <img className='group-img mt-5' src={groupImg} alt="Feature 1" />
                                    </div>

                                    <div className="feature-content ms-3">

                                        <h2 className="feature-title">Protect Personal information</h2>

                                        <ul className="feature-points mt-4">
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={corectImg} alt="Correct Icon" /></span> The first step involves identifying all places where your <br /> personal information might be present.</li>
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={corectImg} alt="Correct Icon" /></span> Once you've identified where your information is held, the <br /> next step is to contact the administrators of this platform</li>
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={corectImg} alt="Correct Icon" /></span> Removing personal information is not a one-time task <br /> but requires ongoing vigilance.</li>
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={corectImg} alt="Correct Icon" /></span> There are professional services and tools available that <br /> specialise in personal information removal.</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-md-5">
                                    <div className="feature-image-box"><img className='group-img-second' src={groupImg2} alt="groupImg2" /></div>
                                </div>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="row align-items-center">
                                <div className="col-md-7 d-flex align-items-center">
                                    <div>
                                        <img className='group-img mt-5' src={groupImg4} alt="Feature 1" />
                                    </div>

                                    <div className="feature-content ms-3">

                                        <h2 className="feature-title">Protect Personal information</h2>

                                        <ul className="feature-points mt-4">
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={gruptCheckmarkImg} alt="Correct Icon" /></span> The first step involves identifying all places where your <br /> personal information might be present.</li>
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={gruptCheckmarkImg} alt="Correct Icon" /></span> Once you've identified where your information is held, the <br /> next step is to contact the administrators of this platform</li>
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={gruptCheckmarkImg} alt="Correct Icon" /></span> Removing personal information is not a one-time task <br /> but requires ongoing vigilance.</li>
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={gruptCheckmarkImg} alt="Correct Icon" /></span> There are professional services and tools available that <br /> specialise in personal information removal.</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-md-5">
                                    <div className="feature-image-box"><img className='group-image-second' src={FrameImg} alt="groupImg2" /></div>
                                </div>
                            </div>
                        </div>

                        <div className="feature-item">
                            <div className="row align-items-center">
                                <div className="col-md-7 d-flex align-items-center">
                                    <div>
                                        <img className='group-img mt-5' src={gruopt4Img} alt="Feature 1" />
                                    </div>

                                    <div className="feature-content ms-3">

                                        <h2 className="feature-title">Protect Personal information</h2>

                                        <ul className="feature-points mt-4">
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={corectImg2} alt="Correct Icon" /></span> The first step involves identifying all places where your <br /> personal information might be present.</li>
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={corectImg2} alt="Correct Icon" /></span> Once you've identified where your information is held, the <br /> next step is to contact the administrators of this platform</li>
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={corectImg2} alt="Correct Icon" /></span> Removing personal information is not a one-time task <br /> but requires ongoing vigilance.</li>
                                            <li className='feature-li'><span className="check-icon"><img className='corect-img' src={corectImg2} alt="Correct Icon" /></span> There are professional services and tools available that <br /> specialise in personal information removal.</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-md-5">
                                    <div className="feature-image-box"><img className='group-img-second' src={group3Img} alt="groupImg2" /></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* fourth section */}

            <section className="pricing-section" id="pricing">
                <div className="container">
                    <div className="text-center mb-5">
                        <button className="second-section-button">Pricing</button>
                        <h2 className="section-title mt-1">Our <span className="section-title-span">Pricing</span> Package</h2>
                    </div>
                    <div className="row align-items-center">
                        <div className="col-md-4">
                            <div className="pricing-card">
                                <h4 className="pricing-text">Basic</h4>
                                <p className="plan-desc">AI chatbot, personalized <br /> recommendations</p>
                                <div className="plan-price"><span className="currency">$</span>0</div>
                                <button className="btn-plan-outline mt-4">Get Started</button>
                                <ul className="plan-features mt-5">
                                    <li className='chekmack-text'><span><img src={gruptCheckmarkImg} alt="" /></span> Type of threat</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Online presence</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Access to all modules</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Notability</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="pricing-card-featured">
                                <h4 className="pricing-text">Premium</h4>
                                <p className="plan-desc">Advanced AI chatbot, priority support, <br /> analytics dashboard</p>
                                <div className="plan-price"><span className="currency">$</span>9.99</div>
                                <button className="btn-plan-filled mt-4">Get Started</button>
                                <ul className="plan-features mt-5">
                                    <li className='chekmack-text'><span><img src={gruptCheckmarkImg} alt="" /></span> Type of threat</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Online presence</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Access to all modules</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Notability</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Optimize existing websites</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="pricing-card">
                                <h4 className="pricing-text">Enterprise</h4>
                                <p className="plan-desc">AI chatbot, personalized <br /> recommendations</p>
                                <div className="plan-price"><span className="currency">$</span>20.99</div>
                                <button className="btn-plan-outline mt-4">Get Started</button>
                                <ul className="plan-features mt-5">
                                    <li className='chekmack-text'><span><img src={gruptCheckmarkImg} alt="" /></span> Type of threat</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Online presence</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Access to all modules</li>
                                    <li className='chekmack-text mt-5'><span><img src={gruptCheckmarkImg} alt="" /></span> Notability</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="container-inner d-flex flex-column align-items-center justify-content-center  mt-5">
                        <button className='testimonials-button'>Testimonials</button>
                        <h2 className='section-title text-center mt-2'>What’s our user <span className='section-title-span'>says </span> <br /> about us</h2>


                        <div className="testimonials-section">
                            <div className="container" id='testimonials-container'>
                                <div className="testimonials-card">

                                    <img className="nav-left" src={NavPrevLeft} alt="prev" />
                                    <img className="nav-right" src={NavPrevRight} alt="next" />
                                    <div className="testimonials-card-inner ">
                                        <div className='d-flex  align-items-center'>
                                            <img className='pic-logo mt-3 ms-2' src={PicImg} alt="" />
                                            <p className='name-text mt-4 ms-2'>David J. Karem <span className='businesmen-text ms-4'><br /> Businessmen ● 1 day ago</span></p>
                                        </div>
                                        <p className='information-text d-flex justify-content-center mt-2'>Forget about spam, advertising mailings, hacking and attacking robots. Keep your real mailbox clean and secure. Temp <br /> Mail provides temporary, secure, anonymous, free, disposable email address. Stalkers and disgruntled acquaintances <br /> use the Internet to find addresses, phone numbers and other personal details about their targets. Identity thieves use <br /> personal information numbers and other personal details..</p>
                                        <div className='d-flex justify-content-center'>
                                            <img className='pagnition-img mt-3 mb-4' src={PagnitionImg} alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className='future-section'>
                <div className="container">
                    <div className="section-inner d-flex flex-column align-items-center justify-content-center text-center">
                        <p className='future-title'>Be part of the future of <br /> IdentityHub</p>
                        <img className='line-img' src={LineImg} alt="" />
                        <p className='future-text mt-3'>Unleash the power of AI within Brainwave. Upgrade your <br /> productivity with Brainwave, the open AI chat app.</p>
                        <button id='start-button' className='btn-plan-filled mt-4'>Start free trail</button>
                    </div>
                </div>
            </section>


            <footer>
                <div className="container">
                    <div className="container-inner">
                        <div className='d-flex justify-content-between'>
                            <div>
                                <img className='logo' src={logo} alt="" />
                            </div>

                            <nav>
                                <ul className='nav-ul d-flex'>
                                    <li><a className='footer-links' href="#">features</a></li>
                                    <li><a className='footer-links' href="#">Services</a></li>
                                    <li><a className='footer-links' href="#">pricing</a></li>
                                    <li><a className='footer-links' href="#">how to use</a></li>
                                </ul>
                            </nav>
                        </div>

                        <div className="line mt-3"></div>

                        <div className='d-flex justify-content-between mt-3 mb-3'>
                            <div>
                                <p className='footer-text mt-2'>© identityhub 2026. All rights reserved</p>
                            </div>

                            <div className='d-flex gap-4'>
                                <a href="#"><img className='footer-icon' src={ComunityIcon1} alt="Community Icon 1" /></a>
                                <a href="#"><img className='footer-icon' src={ComunityIcon2} alt="Community Icon 2" /></a>
                                <a href="#"><img className='footer-icon' src={ComunityIcon3} alt="Community Icon 3" /></a>
                                <a href="#"><img className='footer-icon' src={ComunityIcon4} alt="Community Icon 4" /></a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>



        </div>
    );
};

export default index;
import Netflix from "./icons/Netflix.svg";
import arrow from "./icons/ant-design_right-outlined.svg";
import tv from "./img/tv.png";
import mobile from "./img/mobile.png";
import kids from "./img/kids.png";
import plus from "./icons/light_plus.svg";
import language from "./icons/language-solid.svg";

import "./css/landing.css";

function openAnswer(e) {
    const clicked = e.currentTarget;
    const questionItem = clicked.closest('.question_item') || clicked;
    const answerWrapper = questionItem.nextElementSibling;
    if (!answerWrapper || !answerWrapper.classList.contains('answer_wrapper')) return;
    const answer = answerWrapper.querySelector('.answer');
    if (!answer) return;
    answer.classList.toggle('active');
    let plusEl = null;
    if (clicked && clicked.classList && clicked.classList.contains('plus')) {
        plusEl = clicked;
    } else if (questionItem && questionItem.querySelector) {
        plusEl = questionItem.querySelector('.plus');
    }
    if (plusEl) plusEl.classList.toggle('rotated');
}

export function landing() {
    return (
    <>
        <section className="hero">
            <div className="nav-bar">
                <div className="logo">
                    <img src={Netflix} alt="netflix-logo" />
                </div>
                <div className="sign-in-button">
                    <button>Sign In</button>
                </div>
            </div>
            <div className="hero-content">
                <h1>Unlimited movies, TV shows, and more.</h1>
                <h2>Watch anywhere. Cancel anytime.</h2>
                <p>Ready to watch? Enter your email to create or restart your membership.</p>
                <div className="email-form">
                    <input name="email" placeholder="Email Address" />
                    <button>Get Started <img src={arrow} alt="arrow" /></button>
                </div>
            </div>
        </section>

        <section className="features">
            <div className="text">
                <div className="title">Enjoy on your TV.</div>
                <div className="subtitle">Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.</div>
            </div>
            <div className="image">
                <img src={tv} alt="TV"/>
            </div>
        </section>

        <section className="offline">
            <div className="image">
                <img src={mobile} alt="Mobile"/>
            </div>
            <div className="text">
                <div className="title">Download your shows to watch offline</div>
                <div className="description">Save your favorites easily and always have something to watch.</div>
            </div>
        </section>

        <section className="everywhere">
            <div className="text">
                <div className="title">Watch everywhere.</div>
                <div className="description">Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.</div>
            </div>
        </section>

        <section className="kids">
            <img src={kids} alt="kids"/>
            <div className="text">
                <div className="title">Create profiles for kids.</div>
                <div className="description">Send kids on adventures with their favorite characters in a space made just for them—free with your membership.</div>
            </div>
        </section>

        <section className="faq">
            <div className="faq_container">
                    <div className="title">Frequently Asked Questions</div>
                <div className="question_item">
                    <div className="question">What is Netflix?</div>
                    <img onClick={openAnswer} className="plus" src={plus} alt="plus"/>
                </div>
                <div className="answer_wrapper">
                    <div className="answer">Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.<br/><br/>You can watch as much as you want, whenever you want without a single commercial – all for one low monthly price. There's always something new to discover and new TV shows and movies are added every week!</div>
                </div>
                
                <div className="question_item">
                    <div className="question">How much does Netflix cost?</div>
                    <img onClick={openAnswer} className="plus" src={plus} alt="plus"/>
                </div>
                <div className="answer_wrapper">
                    <div className="answer">Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from USD 6.99 to USD 19.99 a month. No extra costs, no contracts.</div>
                </div>
                <div className="question_item">
                    <div className="question">Where can I watch?</div>
                    <img onClick={openAnswer} className="plus" src={plus} alt="plus"/>
                </div>
                <div className="answer_wrapper">
                    <div className="answer">Watch anywhere, anytime, on an unlimited number of devices. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.<br/><br/>You can also download your favorite shows with the iOS, Android, or Windows 10 app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.</div>
                </div>
                <div className="question_item">
                    <div className="question">How do I cancel?</div>
                    <img onClick={openAnswer} src={plus} className="plus" alt="plus"/>
                </div>
                <div className="answer_wrapper">
                    <div className="answer">Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.</div>
                </div>
                <div className="question_item">
                    <div className="question">What can I watch on Netflix?</div>
                    <img onClick={openAnswer} src={plus} alt="plus"/>
                </div>
                <div className="answer_wrapper">
                    <div className="answer">Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.</div>
                </div>
                <div className="question_item">
                    <div className="question">Is Netflix good for kids?</div>
                    <img onClick={openAnswer} src={plus} alt="plus"/>
                </div>
                <div className="answer_wrapper">
                    <div className="answer">The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space.<br/><br/>Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see.</div>
                </div>
                <div className="get_started">
                    <div className="description">Ready to watch? Enter your email to create or restart your membership.</div>
                    <div className="email-form">
                        <input name="email" placeholder="Email Address"/>
                        <button>Get Started <img src={arrow} alt="arrow"/></button>  
                    </div>
                </div>  
            </div>
        </section>

        <footer>
            <a href="#">
                Questions? Contact us.
            </a>
            <div className="links_wrapper">
                <div className="row1">
                    <a href="#">FAQ</a>
                    <a href="#">Investor Relation</a>
                    <a href="#">Privacy</a>
                    <a href="#">Speed Test</a>
                </div>
                <div className="row2">
                    <a href="#">Help Center</a>
                    <a href="#">Jobs</a>
                    <a href="#">Cookie Preferences</a>
                    <a href="#">Legal Notices</a>
                </div>
                <div className="row3">
                    <a href="#">Account</a>
                    <a href="#">Ways to Watch</a>
                    <a href="#">Corporate Information</a>
                    <a href="#">Only on Netflix</a>
                </div>
                <div className="row4">
                    <a href="#">Media Center</a>
                    <a href="#">Terms of Use</a>
                    <a href="#">Contact Us</a>
                </div>
            </div>
            <div className="language-selector">
                <img src={language} alt="lang"/>
                <select name="language" id="language">
                    <option value="english" selected>English</option>
                    <option value="spanish">Spanish</option>
                </select>
            </div>    
        </footer>
    </>
    );
}
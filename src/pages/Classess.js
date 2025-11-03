import React from 'react'

function Classess() {
  return (
    <section className="section" id="our-classes">
    <div className="container">
        <div className="row">
            <div className="col-lg-6 offset-lg-3">
                <div className="section-heading">
                    <h2>
                        Our <em>Classes</em>
                    </h2>
                    <img src="assets/images/line-dec.png" alt="" />
                    
                </div>
            </div>
        </div>
        <div className="row" id="tabs">
            <div className="col-lg-4">
                <ul>
                    <li>
                        <a href="#tabs-1">
                            <img src="assets/images/tabs-first-icon.png" alt="" />
                            Strength Training Class
                        </a>
                    </li>
                    <li>
                        <a href="#tabs-2">
                            <img src="assets/images/tabs-first-icon.png" alt="" />
                            Cardio Class
                        </a>
                    </li>
                    <li>
                        <a href="#tabs-3">
                            <img src="assets/images/tabs-first-icon.png" alt="" />
                            Balance Class
                        </a>
                    </li>
                    <li>
                        <a href="#tabs-4">
                            <img src="assets/images/tabs-first-icon.png" alt="" />
                            Yoga Class
                        </a>
                    </li>
                   
                </ul>
            </div>
            <div className="col-lg-8">
                <section className="tabs-content">
                    <article id="tabs-1">
                        <img src="assets/images/training-image-01.jpg" alt="Strength Class" />
                        <h4>Strength Training Class</h4>
                        <p>
                        Welcome to our gym, where we offer an unparalleled Power Fitting class that promises to redefine your fitness journey.
                         Power Fitting is our innovative, high-intensity workout designed to sculpt your muscles, boost your stamina, and enhance your overall strength.
                          Whether you're a seasoned athlete or a fitness newbie, our expert trainers will guide you through a series of dynamic exercises that combine strength training, cardio, and functional movements. Each session is tailored to push your limits while ensuring proper form and safety.
                           Get ready to sweat, challenge yourself, and achieve your fitness goals in a supportive and motivating environment. Join our Power Fitting class and experience the ultimate fitness transformation today!

                        </p>
                      
                    </article>
                    <article id="tabs-2">
                        <img
                            src="assets/images/training-image-02.jpg"
                            alt="Second Training"
                        />
                        <h4>Cardio Class</h4>
                        <p>
                        Our cardio classes are designed to elevate your heart rate, torch calories, and boost your overall fitness level. 
                        From high-energy dance sessions and heart-pounding spin classes to rhythmic aerobics and dynamic interval training, there's something for everyone. Our expert instructors are dedicated to motivating you and ensuring you get the most out of every session.
                         Whether you're a beginner or a seasoned fitness enthusiast, our classes offer a fun and supportive environment to help you achieve your health and wellness goals.
                         Join us and feel the rhythm of a healthier, happier you!
                        </p>
                        
                    </article>
                    <article id="tabs-3">
                        <img src="assets/images/training-image-03.jpg" alt="Third Class" />
                        <h4>Balance training Class</h4>
                        <p>
                        Discover the art of stability and strength with our specialized balance training classes! At our gym, we offer a variety of sessions designed to improve your core strength, posture, and overall balance.
                        Our expert trainers employ a mix of dynamic exercises and steady routines, using equipment like balance boards, stability balls, and resistance bands to challenge and engage your muscles.
                        Whether you're looking to enhance your athletic performance, prevent falls, or simply boost your everyday mobility, our balance training classes provide a supportive and motivating environment to help you achieve your goals.
                         Step into a world of improved coordination and confidence with us today!
                        </p>
                        
                    </article>
                    <article id="tabs-4">
                        <img
                            src="assets/images/training-image-04.jpg"
                            alt="Fourth Training"
                        />
                        <h4>yoga Class</h4>
                        <p>
                        Our gym offers a variety of yoga sessions tailored to suit all levels, from beginners to advanced practitioners. 
                        Our experienced and certified instructors guide you through a series of postures, breathing exercises, and meditation techniques designed to enhance your flexibility, build strength, and promote mental clarity. Whether you're looking to reduce stress, improve your physical fitness, or find a moment of peace in your busy day, our yoga classes provide a serene and welcoming environment. 
                        Join us to embark on a journey of holistic well-being and discover the transformative power of yoga!
                        </p>
                       
                    </article>
                </section>
            </div>
        </div>
    </div>
</section>
  )
}

export default Classess

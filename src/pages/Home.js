import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import Header from "../components/Header";
function Home() {
  return (
    <div>
      <main class="w-full">
        <Header />
        <div className="bg-gray-100">
          <section className="cover bg-blue-teal-gradient relative bg-blue-600 px-4 sm:px-8 lg:px-16 xl:px-40 2xl:px-64 overflow-hidden py-24 sm:py-48 flex items-center min-h-screen rounded-br-3xl">
            <div className="h-full absolute left-0 w-full z-0">
              <video
                autoPlay
                muted
                loop
                id="bg-video"
                className="w-full h-full object-cover"
              >
                <source src="assets/images/gym-video.mp4" type="video/mp4" />
              </video>
            </div>

            <div className="flex justify-around items-center relative z-10 h-full lg:mt-16 w-full">
              <div className="flex flex-col lg:flex-row items-center w-full px-4 sm:px-8">
                <div className="text-center lg:text-left lg:flex-1">
                  <h1 className="text-white text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-tight">
                    Easy With Our Gym
                  </h1>
                  <p className="text-orange-100 text-lg sm:text-xl md:text-2xl leading-snug mt-4">
                    Work Harder Get Stronger
                  </p>
                  <Link to="/book-appoinment" className="px-6 sm:px-8 py-3 sm:py-4 bg-teal-500 text-white rounded inline-block mt-8 font-semibold">
                                        BECOME A MEMBER
                                    </Link>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="section" id="features">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 offset-lg-3">
                <div className="section-heading">
                  <h2>
                    Choose <em>Program</em>
                  </h2>
                  <img src="assets/images/line-dec.png" alt="waves" />

                  <h2>
                    we offer a variety of fitness <em>programs</em>
                    designed to cater to different fitness levels and goals.
                    Whether you're looking to build strength, improve
                    flexibility, or burn fat, we have a <em>program</em> for
                    you.
                  </h2>
                </div>
              </div>
              <div className="col-lg-6">
                <ul className="features-items">
                  <li className="feature-item">
                    <div className="left-icon">
                      <img
                        src="assets/images/features-first-icon.png"
                        alt="First One"
                      />
                    </div>
                    <div className="right-content">
                      <h4>Basic Fitness</h4>
                      <p>
                        <em>
                          Whether you're just starting your fitness journey or
                          you're a seasoned athlete, our gym is designed to meet
                          your needs. With state-of-the-art equipment, a variety
                          of workout classes, and expert trainers, we provide a
                          welcoming space for all.
                        </em>
                      </p>
                    </div>
                  </li>
                  <li className="feature-item">
                    <div className="left-icon">
                      <img
                        src="assets/images/features-first-icon.png"
                        alt="second one"
                      />
                    </div>
                    <div className="right-content">
                      <h4>Cardio</h4>
                      <p>
                        <em>
                          Our gym features a variety of cardio equipment, from
                          treadmills and ellipticals to rowing machines and spin
                          bikes, ensuring you find the right fit for your
                          workout routine.
                        </em>
                      </p>
                    </div>
                  </li>
                  <li className="feature-item">
                    <div className="left-icon">
                      <img
                        src="assets/images/features-first-icon.png"
                        alt="third gym training"
                      />
                    </div>
                    <div className="right-content">
                      <h4>Basic Muscle Course</h4>
                      <p>
                        <em>
                          Learn the fundamentals of muscle building with
                          easy-to-follow workouts that build strength and
                          endurance.
                        </em>
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="col-lg-6">
                <ul className="features-items">
                  <li className="feature-item">
                    <div className="left-icon">
                      <img
                        src="assets/images/features-first-icon.png"
                        alt="fourth muscle"
                      />
                    </div>
                    <div className="right-content">
                      <h4>Advanced Muscle Course</h4>
                      <p>
                        <em>
                          Advanced training programs designed to target every
                          muscle group for explosive strength
                        </em>
                      </p>
                    </div>
                  </li>
                  <li className="feature-item">
                    <div className="left-icon">
                      <img
                        src="assets/images/features-first-icon.png"
                        alt="training fifth"
                      />
                    </div>
                    <div className="right-content">
                      <h4>Yoga Training</h4>
                      <p>
                        <em>
                          Improve joint health, flexibility, and muscle tone,
                          all while preventing injuries and enhancing overall
                          performance.
                        </em>
                      </p>
                    </div>
                  </li>
                  <li className="feature-item">
                    <div className="left-icon">
                      <img
                        src="assets/images/features-first-icon.png"
                        alt="gym training"
                      />
                    </div>
                    <div className="right-content">
                      <h4>Body Building Course</h4>
                      <p>
                        <em>
                          Push your limits and sculpt the body you've always
                          wanted. Join our Bodybuilding Course today and start
                          building a physique that stands out.
                        </em>
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="call-to-action">
          <div className="container">
            <div className="row">
              <div className="col-lg-10 offset-lg-1">
                <div className="cta-content">
                  <h2>
                    Don’t <em>think</em>, begin <em>today</em>!
                  </h2>

                  <div className="main-button mt-5 scroll-to-section">
                    <a href="/book-appoinment">Become a member</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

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
                    <img
                      src="assets/images/training-image-01.jpg"
                      alt="Strength Class"
                    />
                    <h4>Strength Training Class</h4>
                    <p>
                      Welcome to our gym, where we offer an unparalleled Power
                      Fitting class that promises to redefine your fitness
                      journey. Power Fitting is our innovative, high-intensity
                      workout designed to sculpt your muscles, boost your
                      stamina, and enhance your overall strength. Whether you're
                      a seasoned athlete or a fitness newbie, our expert
                      trainers will guide you through a series of dynamic
                      exercises that combine strength training, cardio, and
                      functional movements. Each session is tailored to push
                      your limits while ensuring proper form and safety. Get
                      ready to sweat, challenge yourself, and achieve your
                      fitness goals in a supportive and motivating environment.
                      Join our Power Fitting class and experience the ultimate
                      fitness transformation today!
                    </p>
                  </article>
                  <article id="tabs-2">
                    <img
                      src="assets/images/cardio-training.jpg"
                      alt="Second Training"
                    />
                    <h4>Cardio Class</h4>
                    <p>
                      Our cardio classes are designed to elevate your heart
                      rate, torch calories, and boost your overall fitness
                      level. From high-energy dance sessions and heart-pounding
                      spin classes to rhythmic aerobics and dynamic interval
                      training, there's something for everyone. Our expert
                      instructors are dedicated to motivating you and ensuring
                      you get the most out of every session. Whether you're a
                      beginner or a seasoned fitness enthusiast, our classes
                      offer a fun and supportive environment to help you achieve
                      your health and wellness goals. Join us and feel the
                      rhythm of a healthier, happier you!
                    </p>
                  </article>
                  <article id="tabs-3">
                    <img
                      src="assets/images/balancetraininghero.jpg"
                      alt="Third Class"
                    />
                    <h4>Balance training Class</h4>
                    <p>
                      Discover the art of stability and strength with our
                      specialized balance training classes! At our gym, we offer
                      a variety of sessions designed to improve your core
                      strength, posture, and overall balance. Our expert
                      trainers employ a mix of dynamic exercises and steady
                      routines, using equipment like balance boards, stability
                      balls, and resistance bands to challenge and engage your
                      muscles. Whether you're looking to enhance your athletic
                      performance, prevent falls, or simply boost your everyday
                      mobility, our balance training classes provide a
                      supportive and motivating environment to help you achieve
                      your goals. Step into a world of improved coordination and
                      confidence with us today!
                    </p>
                  </article>
                  <article id="tabs-4">
                    <img src="assets/images/yoga.jpg" alt="Fourth Training" />
                    <h4>yoga Class</h4>
                    <p>
                      Our gym offers a variety of yoga sessions tailored to suit
                      all levels, from beginners to advanced practitioners. Our
                      experienced and certified instructors guide you through a
                      series of postures, breathing exercises, and meditation
                      techniques designed to enhance your flexibility, build
                      strength, and promote mental clarity. Whether you're
                      looking to reduce stress, improve your physical fitness,
                      or find a moment of peace in your busy day, our yoga
                      classes provide a serene and welcoming environment. Join
                      us to embark on a journey of holistic well-being and
                      discover the transformative power of yoga!
                    </p>
                  </article>
                </section>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="schedule">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 offset-lg-3">
                <div className="section-heading dark-bg">
                  <h2>
                    Classes <em>Schedule</em>
                  </h2>
                  <img src="assets/images/line-dec.png" alt="" />
                  <p></p>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-12"></div>
              <div className="col-lg-10 offset-lg-1">
                <div className="schedule-table filtering">
                  <table>
                    <tbody>
                      <tr>
                        <td className="day-time">Fitness Class</td>
                        <td
                          className="monday ts-item show"
                          data-tsmeta="monday"
                        >
                          10:00AM - 11:30AM
                        </td>
                        <td
                          className="tuesday ts-item show"
                          data-tsmeta="tuesday"
                        >
                          2:00PM - 3:30PM
                        </td>
                        <td>Trainer 1</td>
                      </tr>
                      <tr>
                        <td className="day-time">Muscle Training</td>
                        <td
                          className="friday ts-item show"
                          data-tsmeta="friday"
                        >
                          10:00AM - 11:30AM
                        </td>
                        <td
                          className="thursday friday ts-item show"
                          data-tsmeta="thursday"
                        >
                          2:00PM - 3:30PM
                        </td>
                        <td>Trainer 2</td>
                      </tr>
                      <tr>
                        <td className="day-time">Body Building</td>
                        <td
                          className="tuesday ts-item show"
                          data-tsmeta="tuesday"
                        >
                          10:00AM - 11:30AM
                        </td>
                        <td
                          className="monday ts-item show"
                          data-tsmeta="monday"
                        >
                          2:00PM - 3:30PM
                        </td>
                        <td>Trainer 3</td>
                      </tr>
                      <tr>
                        <td className="day-time">Yoga Training Class</td>
                        <td
                          className="wednesday ts-item show"
                          data-tsmeta="wednesday"
                        >
                          10:00AM - 11:30AM
                        </td>
                        <td
                          className="friday ts-item show"
                          data-tsmeta="friday"
                        >
                          2:00PM - 3:30PM
                        </td>
                        <td>Trainer 4</td>
                      </tr>
                      <tr>
                        <td className="day-time">Advanced Training</td>
                        <td
                          className="thursday ts-item show"
                          data-tsmeta="thursday"
                        >
                          10:00AM - 11:30AM
                        </td>
                        <td
                          className="wednesday ts-item show"
                          data-tsmeta="wednesday"
                        >
                          2:00PM - 3:30PM
                        </td>
                        <td>Trainer 5</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section mt-0" id="trainers">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 offset-lg-3">
                <div className="section-heading">
                  <h2>
                    Expert <em>Trainers</em>
                  </h2>
                  <img src="assets/images/line-dec.png" alt="" />
                  <p>
                    <h2>
                      "Maximize Your <em>Results</em> : Personal{" "}
                      <em> Training </em>+ <em>Nutrition</em> Coaching Package"
                    </h2>
                  </p>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-4">
                <div className="trainer-item">
                  <div className="image-thumb">
                    <img src="assets/images/first-trainer.jpg" alt="" />
                  </div>
                  <div className="down-content">
                    <span>Strength Trainer</span>
                    <h4>Bret D. Bowers</h4>
                    <p>
                      Our strength trainer is the cornerstone of our gym,
                      dedicated to helping you build power and endurance. With a
                      wealth of experience in strength training, our trainer
                      designs customized workout plans that align with your
                      fitness aspirations. Whether you're aiming to increase
                      muscle mass, improve performance, or enhance overall
                      strength, our trainer provides expert guidance, support,
                      and motivation. Emphasizing proper form, injury
                      prevention, and effective techniques, our strength trainer
                      ensures you achieve your fitness goals safely and
                      efficiently.
                    </p>
                    <ul className="social-icons">
                      <li>
                        <a href="#">
                          <i className="fa fa-facebook" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fa fa-twitter" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fa fa-linkedin" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="trainer-item">
                  <div className="image-thumb">
                    <img src="assets/images/second-trainer.jpg" alt="" />
                  </div>
                  <div className="down-content">
                    <span>Muscle Trainer</span>
                    <h4>Hector T. Daigl</h4>
                    <p>
                      our professional muscle trainer is the heart of your
                      fitness journey. Specializing in muscle building and
                      strength training, our trainer crafts personalized
                      programs that cater to your unique fitness goals. Whether
                      you're a beginner or a seasoned athlete, you'll benefit
                      from our trainer's expertise, motivation, and dedication
                      to your progress. With a focus on proper technique, injury
                      prevention, and optimal results,
                    </p>
                    <ul className="social-icons">
                      <li>
                        <a href="#">
                          <i className="fa fa-facebook" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fa fa-twitter" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fa fa-linkedin" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="trainer-item">
                  <div className="image-thumb">
                    <img src="assets/images/third-trainer.jpg" alt="" />
                  </div>
                  <div className="down-content">
                    <span>Power Trainer</span>
                    <h4>Paul D. Newman</h4>
                    <p>
                      committed to elevating your strength and performance to
                      new heights. With extensive expertise in power training,
                      our trainer creates customized programs designed to
                      maximize your explosive strength, speed, and overall
                      power.Focusing on advanced techniques, safety, and
                      effective training methods, our power trainer ensures you
                      achieve peak performance in every session. Join us and
                      unlock your full power potential in an energetic and
                      empowering environment. 
                    </p>
                    <ul className="social-icons">
                      <li>
                        <a href="#">
                          <i className="fa fa-facebook" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fa fa-twitter" />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <i className="fa fa-linkedin" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section d-flex justify-content-center align-items-center mt-1"
          id="contact-us"
        >
          <div className="col-lg-6 col-md-6 col-xs-12">
            <div className="contact-form mt-0 mb-4">
              <form>
                <div className="row">
                  <div className="col-md-6 col-sm-12">
                    <fieldset>
                      <input
                        name="name"
                        type="text"
                        id="name"
                        placeholder="Your Name*"
                        required=""
                      />
                    </fieldset>
                  </div>
                  <div className="col-md-6 col-sm-12">
                    <fieldset>
                      <input
                        name="email"
                        type="text"
                        id="email"
                        pattern="[^ @]*@[^ @]*"
                        placeholder="Your Email*"
                        required=""
                      />
                    </fieldset>
                  </div>
                  <div className="col-md-12 col-sm-12">
                    <fieldset>
                      <input
                        name="subject"
                        type="text"
                        id="subject"
                        placeholder="Subject"
                      />
                    </fieldset>
                  </div>
                  <div className="col-lg-12">
                    <fieldset>
                      <textarea
                        name="message"
                        rows={6}
                        id="message"
                        placeholder="Message"
                        required=""
                        defaultValue={""}
                      />
                    </fieldset>
                  </div>
                  <div className="col-lg-12">
                    <fieldset>
                      <button
                        type="submit"
                        id="form-submit"
                        className="main-button"
                      >
                        Send Message
                      </button>
                    </fieldset>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;

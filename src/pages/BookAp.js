import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Lottie from 'lottie-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import backAnimation from '../images/back.json';
import treatmentCategory from '../helpers/TreatmentCategory';
import SummaryApi from '../common';

function BookAp() {
  const [data, setData] = useState({
    fullname: '',
    phone: '',
    treatment: '',
    message: ''
  });

  const navigate = useNavigate();

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    toast.success("Your Appointment have   been booked, we will contact you soon on your provided details");
    navigate('/');

  };

  return (
    <div>
      <main>
        <section className="flex flex-col md:flex-row h-screen items-center" style={{ marginTop: "300px", marginBottom: "150px" }}>
          <div className="bg-white w-full md:max-w-md lg:max-w-full md:mx-auto md:mx-0 md:w-1/2 h-screen px-6 lg:px-16 xl:px-24 flex items-center justify-center">
            <div className="w-full pt-2">
              <Link to="/" className="font-bold text-2xl">
                <Lottie className="h-20" title="Go Home" animationData={backAnimation} />
              </Link>

              <h1 className="text-xl md:text-3xl font-bold leading-tight mt-12">
                Book your appointment with Training Studio in 2 minutes
              </h1>
              <p className="text-gray-700 mt-4">
                At Training Studio we prioritize your time and convenience. Our streamlined booking process ensures you can
                schedule your appointment quickly and easily. Experience top-notch Training  without the hassle.
                Join us for a healthier, brighter Health today!
              </p>

              <form className="mt-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="fullname"
                    id="fullname"
                    value={data.fullname}
                    onChange={handleOnChange}
                    placeholder="Enter Full Name"
                    className="w-full px-4 py-3 rounded bg-gray-200 mt-1 border focus:border-blue-500 focus:bg-white focus:outline-none"
                    required
                  />
                </div>

                <div className="flex flex-col md:flex-row items-start mt-4 md:-mx-4">
                  <div className="w-full md:mx-4">
                    <label className="block text-gray-700">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      value={data.phone}
                      onChange={handleOnChange}
                      placeholder="Enter Phone Number"
                      className="w-full px-4 py-3 rounded bg-gray-200 mt-1 border focus:border-blue-500 focus:bg-white focus:outline-none"
                      required
                    />
                  </div>

                  <div className="w-full md:mx-4 mt-4 md:mt-0">
                    <label htmlFor="treatment" className="block text-gray-700">Training</label>
                    <div className="relative mt-1">
                      <select
                        name="treatment"
                        id="treatment"
                        value={data.treatment}
                        onChange={handleOnChange}
                        className="w-full px-4 py-3 rounded bg-gray-200 border focus:border-blue-500 focus:bg-white focus:outline-none appearance-none"
                        required
                      >
                        <option value="">Select Training </option>
                        {treatmentCategory.map((el, index) => (
                          <option value={el.value} key={el.value + index}>{el.label}</option>
                        ))} 
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full mt-4">
                  <label className="block text-gray-700">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Write message"
                    value={data.message}
                    onChange={handleOnChange}
                    className="w-full px-4 py-3 rounded bg-gray-200 mt-1 border focus:border-blue-500 focus:bg-white focus:outline-none resize-none"
                    rows="3"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full block bg-blue-500 hover:bg-blue-400 focus:bg-blue-400 text-white font-semibold rounded px-4 py-3 mt-4"
                >
                  Book Appointment
                </button>
              </form>

             
            </div>
          </div>

          <div className="bg-blue-600 hidden lg:block w-full md:w-1/2 h-screen">
            <img
              src="https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Dental care"
              className="object-cover w-full h-full"
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default BookAp;

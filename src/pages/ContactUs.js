import React, { useState, useEffect } from 'react';

function ContactUs() {
  const [scrollPos, setScrollPos] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentPosition = window.scrollY;
      setScrollPos(currentPosition);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <section className= "section d-flex justify-content-center align-items-center" id="contact-us" >
   
                            <div className="col-lg-6 col-md-6 col-xs-12">
                                <div className="contact-form mt-5">
                                    <form >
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
    
  );
};

export default ContactUs

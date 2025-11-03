import React from 'react'

function Schedules() {
    return (
        <>
            <section className="section" id="schedule">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 offset-lg-3">
                            <div className="section-heading dark-bg">
                                <h2>
                                    Classes <em>Schedule</em>
                                </h2>
                                <img src="assets/images/line-dec.png" alt="" />
                                <p>
                                    
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                           
                        </div>
                        <div className="col-lg-10 offset-lg-1">
                            <div className="schedule-table filtering">
                                <table>
                                    <tbody>
                                        <tr>
                                            <td className="day-time">Fitness Class</td>
                                            <td className="monday ts-item show" data-tsmeta="monday">
                                                10:00AM - 11:30AM
                                            </td>
                                            <td className="tuesday ts-item show" data-tsmeta="tuesday">
                                                2:00PM - 3:30PM
                                            </td>
                                            <td>Trainer 1</td>
                                        </tr>
                                        <tr>
                                            <td className="day-time">Muscle Training</td>
                                            <td className="friday ts-item  show" data-tsmeta="friday">
                                                10:00AM - 11:30AM
                                            </td>
                                            <td className="thursday friday ts-item  show" data-tsmeta="thursday">
                                                2:00PM - 3:30PM
                                            </td>
                                            <td>Trainer 2</td>
                                        </tr>
                                        <tr>
                                            <td className="day-time">Body Building</td>
                                            <td className="tuesday ts-item  show" data-tsmeta="tuesday">
                                                10:00AM - 11:30AM
                                            </td>
                                            <td className="monday ts-item show" data-tsmeta="monday">
                                                2:00PM - 3:30PM
                                            </td>
                                            <td>Trainer 3</td>
                                        </tr>
                                        <tr>
                                            <td className="day-time">Yoga Training Class</td>
                                            <td className="wednesday ts-item  show" data-tsmeta="wednesday">
                                                10:00AM - 11:30AM
                                            </td>
                                            <td className="friday ts-item  show" data-tsmeta="friday">
                                                2:00PM - 3:30PM
                                            </td>
                                            <td>Trainer 4</td>
                                        </tr>
                                        <tr>
                                            <td className="day-time">Advanced Training</td>
                                            <td className="thursday ts-item  show" data-tsmeta="thursday">
                                                10:00AM - 11:30AM
                                            </td>
                                            <td className="wednesday ts-item  show" data-tsmeta="wednesday">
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
            
        </>
    )
}

export default Schedules
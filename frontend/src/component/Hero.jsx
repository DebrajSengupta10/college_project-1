import React from 'react'
import './Hero.css'
import { useNavigate } from "react-router-dom";

const Hero = () => {
    const navigate = useNavigate();
    return (
        <div className='main-div'>
            <div className="wrapper">

                <div className='custom-pill'>
                    <h3>
                        Hi I am Your AI Trip Planner
                    </h3>
                </div>
            </div>

            <div className="info">

                <h1>Support. Engage.
                    Guidance.
                    Travel Agency Trained on Your Knowledge Base</h1>
                <h4>Deliver exceptional customer support and generate leads with AI agents that truly know
                    your business. Galichat learns from your knowledge base to provide accurate,
                    context-aware responses that grow your business.</h4>
            </div>
            <div className="wrapper2">

                <button className='b-1'  onClick={() => navigate("/trip-planner")}>
                    Create Trip
                </button>
            </div>
        </div>
    )
}
export default Hero;
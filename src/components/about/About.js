import React from 'react'
import './About.css'
import Typewriter from 'typewriter-effect'
import { Link } from 'react-scroll'
import { Fade } from 'react-reveal'
import Section from '../section/Section'
import photo from '../../images/alen-full.jpg'

const About = () => {
  return (
    <>
      

      <Section title="About">
        <div className="about-content">
          <Fade duration={1000}>
            <div className="about-text">
              <h2>Who am I?</h2>
              <p>
                I'm Alen{' '}
                <span role="img" aria-label="smile">
                  😄
                </span>{' '}
              </p>
              <p>
                <span role="img" aria-label="lightning">
                  ⚡
                </span>{' '}
                I'm a software developer who works across full-stack development, cybersecurity and ML-integrated systems. I like problems where the engineering is the hard part: latency budgets, access control and messy data.
              </p>
              <p>
                <span role="img" aria-label="lightning">
                  ⚡
                </span>{' '}
                I'm studying <b>B.Tech in Computer Science and Engineering</b> at <b>Rajagiri School of Engineering &amp; Technology</b>, Kochi (CGPA 9.03).
              </p>
              <p>
                <span role="img" aria-label="lightning">
                  ⚡
                </span>{' '}
                I work with Python, React, Flask, FastAPI, Active Directory tooling and language models.
              </p>
              <div className="typewriter">
                <p className="typewriter-start">
                  <span role="img" aria-label="lightning">
                    ⚡
                  </span>{' '}
                  I love
                </p>
                <Typewriter
                  options={{
                    strings: [
                      'building REST APIs',
                      'tracing suspicious logins',
                      'shipping real-time AI tools',
                      'fixing hard-to-find bugs',
                      'winning hackathons',
                    ],
                    autoStart: true,
                    loop: true,
                  }}
                />
                <p>.</p>
              </div>
              <p>
                Since 2025 I've worked on startup and production teams, built tools for security audits and won second place at HackSUS V. This has led to some real <Link
                  className="textLink"
                  to="projects"
                  spy={true}
                  smooth={true}
                  duration={500}
                  aria-label="View projects section"
                >
                  projects
                </Link>
                , worked at some{' '}
                <Link
                  className="textLink"
                  to="experience"
                  spy={true}
                  smooth={true}
                  duration={500}
                  aria-label="View experience section"
                >
                  great teams
                </Link>
                , and learned from some great people.
              </p>
              <div className="location-wrapper">
                <svg
                  className="octicon octicon-location"
                  viewBox="0 0 16 16"
                  version="1.1"
                  width="16"
                  height="16"
                  aria-hidden="true"
                >
                  <path
                    fill="white"
                    fillRule="evenodd"
                    d="M11.536 3.464a5 5 0 010 7.072L8 14.07l-3.536-3.535a5 5 0 117.072-7.072v.001zm1.06 8.132a6.5 6.5 0 10-9.192 0l3.535 3.536a1.5 1.5 0 002.122 0l3.535-3.536zM8 9a2 2 0 100-4 2 2 0 000 4z"
                  ></path>
                </svg>
                <p>Kochi, Kerala, India</p>
              </div>
            </div>
          </Fade>
          {/* <Skills /> */}
          <div className="lottie-icon">
            <img src={photo} alt="Alen Saji Skariah" style={{ width: '100%', maxWidth: 320, borderRadius: 16, border: '0.2rem solid #0be779', display: 'block', margin: '0 auto' }} />
          </div>
        </div>
      </Section>
    </>
  )
}

export default About

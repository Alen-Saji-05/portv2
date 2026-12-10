import React from 'react'
import './Contact.css'
import Section from '../section/Section'
import { Bounce } from 'react-reveal'
import ContactForm from '../contactForm/ContactForm'
import linkedin from '../../images/social/linkedin.png'
import github from '../../images/social/github.png'

const Contact = () => {
  return (
    <Section title="Contact">
      <ContactForm />
      <Bounce cascade>
        <div className="links">
          <a href="https://github.com/Alen-Saji-05" target="_blank" rel="noopener noreferrer">
            <img src={github} alt="Github Logo" width="40px" />
          </a>
          <a href="https://linkedin.com/in/alen-saji-skariah" target="_blank" rel="noopener noreferrer">
            <img src={linkedin} alt="Linkedin Logo" width="40px" />
          </a>
        </div>
      </Bounce>
    </Section>
  )
}

export default Contact

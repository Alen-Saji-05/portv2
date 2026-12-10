import React, { useRef } from 'react'
import IsVisible from 'react-is-visible'
import { Fade } from 'react-reveal'
import skillsData from '../../data/skills.json'
import Section from '../section/Section'
import './skills.css'

const Skills = () => {
	const skillsWrapper = useRef()
	const { skills } = skillsData

	return (
		<Section title="Skills">
			<div className="skills-content">
				<Fade duration={1000}>
					<div style={{ position: 'relative', width: '100%', maxWidth: '90%' }}>
						<IsVisible once>
							{(isVisibleSkillsWrapper) => (
								<div
									className="skills-wrapper"
									style={
										isVisibleSkillsWrapper
											? {
												transition: '1s opacity ease-in-out',
												transform: `translateX(0)`,
												opacity: 1,
											}
											: {}
									}
								>
									<ul className="skills" ref={skillsWrapper}>
										{skills.map((skill, i) => {
											return (

												<li className="skill-bar-wrapper" key={i}>
													<div style={{ marginTop: '11px' }}>
														<span style={{display:'inline-flex',alignItems:'center',justifyContent:'center',width:46,height:46,borderRadius:'50%',background:'#0be779',color:'#0b0f19',fontWeight:700,fontSize:16}}>{skill.skillName.replace(/[^A-Za-z0-9 ]/g,'').split(' ').map((w)=>w[0]).join('').slice(0,2).toUpperCase()}</span>
													</div>
													<div className="skill-name">{skill.skillName}</div>
												</li>
											)
										})}
									</ul>
								</div>
							)}
						</IsVisible>
					</div>
				</Fade>
			</div>
		</Section>

	)
}

export default Skills

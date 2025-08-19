import React from 'react'
import './About.css'
const About = () => {
  return (
    <div>

              <h1 className="header1">About Me</h1>
              <hr />
        <section className='contact'>

          <div className='firstPart'>

           

<div className="firstpart-content">


             

              <div className="paragraph">

                <ul>

                  <li>i am a multi-faceted IT professional with a comprehensive background spanning
                    web development,UI/UX design, and front-end development.
                  </li>

                  <li>
                    my work is defined by ability to Merge strong analytical thinking with creative design

                  </li>

                  <li>
                    as a highly motivated and hardworking team player, i excel at turning complex challenges into elegant
                    ,user-centric solutions. 
                  </li>

                  <li>
                    my core advantage lies in my passion for creative problem-solving and my commitment to building seamless
                    ,impactful web applications 
                  </li>
                </ul>
              </div>

           

            <div className="education">

              <h1 className="header2">education</h1>

              <ul>
                <li className="edu">
                  3rd history degree
                </li>
                <li className="edu">
                 software engineering
                  </li>
                <li className="edu">
                network engineering
                </li>
                <li className="edu">
                  web development 
                  </li>
                <li className="edu">
                  ui/ux design
                  </li>
              </ul>

            </div>
</div>
          </div>

<hr />

          <div className='SecondPart'>


          <div className="wordExperience">
            <h1 className='wordEx'>work experience</h1>
            <ul  className='workExperienceList'>
              <li>
                <p>Data analyst <span>2019-2021</span></p> 
              </li>

              <li>
                <p>senior it technician <span>2021-2023</span></p> 
              </li>

    <li>
      <p>owner of partnership <span>2023-2024</span></p> 
    </li>

              <li>
                <p>frontend developer <br />
                web design & ui<span>2024-2024</span> </p> 
              </li>
            </ul>
          </div>







          {/* personal skills */}

            <div className="skill">

          <div className="personalskill">
            <h1 className="personalHeader">personal skills</h1>
            <ul>
              <li>team player</li>
              <li>problem solver</li>
              <li>creative thinker</li>
              <br />

              <li>adaptable</li>
              <li>effective communicator</li>
              <li>
                time management
              </li>
            </ul>
          </div>

          <div className="softwareSkill">
            <h1 className="softwareHeader">software skills</h1>
            <ul>
              <li>html</li>
              <li>css</li>
              <li>javascript</li>
              <li>react</li>
              <br />
              <li>figma</li>
              <li>bootstrap</li>
              <li>sass</li>
              <li>redux</li>
              <br />
              <li>sql</li>
            </ul>
          </div>
            </div>
          </div>


        </section>
    

    </div>
  )
}

export default About

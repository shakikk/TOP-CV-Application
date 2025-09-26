import { useState } from 'react'
import './App.css'
import Profile from './components/Profile'
import Education from './components/Education'
import Experience from './components/Experience'
import phone from "./assets/phone-call.png"
import email from "./assets/email.png"
function App(){
  const [profile, setProfile] = useState(
    {name: "Shakik Khan", email: "Shakik03@gmail.com", phone: " +44 0123456789", isEditing: true}
  );

  const [education, setEducation] = useState([
    {school: "Queen Mary, University of London", studyTitle: "BEng Computer Systems Engineering with Industrial Placement", studyStartDate: "01/2021", studyEndDate: "01/2025", isEditing: true},
    {school: "Haverstock School Sixth Form", studyTitle: "A-Level Computer Science, Mathematics & Economics", studyStartDate: "09/2019", studyEndDate: "06/2021", isEditing: true} 
  ]);

  const [experience, setExperience] = useState([
    {companyName: "Babylon Park", positionTitle: "Technical Manager", responsibilities: "- Achieved >98% uptime as measured by equipment availability by diagnosing and repairing software/hardware issues across 100+ arcade machines and 7 rides. - Doubled network speeds as measured by bandwidth tests by installing and upgrading infrastructure with 30+ access points and 10+ security cameras. - Improved system reliability as measured by bug reports by testing and reporting issues with website, mobile apps, kiosks, and POS systems. - Reduced spare part costs by 90% as measured by procurement expenses by designing and 3D printing custom components using Fusion360. - Generated £145K additional annual revenue as measured by financial reporting by implementing process improvements and technical modifications. - Boosted app adoption by 50% through engagement initiatives.", positionStartDate: "06/2022", positionEndDate: "06/2025", isEditing: true}
  ]);

  return(
  <>
  <div className="forms">
    <Profile 
      profile={profile}
      setProfile={setProfile}
    />
    <Education 
      education={education}
      setEducation={setEducation}
    />
    <Experience 
      experience={experience}
      setExperience={setExperience}
    />
  </div>

  <div className="preview">
    <div className="profile">
      <h2>{profile.name}</h2>
      <div className="contact">
        <div className="contact-methods">
          <img src={phone} height="16px"/>
          <p> {profile.phone} </p>
        </div>
        <div className="contact-methods">
          <img src={email} height="16px"/> 
          <p> {profile.email} </p>
        </div>
      </div>
    </div>

    <div className="education">
      <h4 className="preview-section-title"> Education </h4>

      {education.map((edu, index) => (
        <>
          <div className="preview-study-dates">
            <p><strong> {edu.studyTitle} </strong></p>
            <p> {edu.studyStartDate} - {edu.studyEndDate} </p>
          </div>
          <p> {edu.school} </p>
        </>
      ))}
    </div>

    <div className="experience">
      <h4 className="preview-section-title"> Experience </h4>
        {experience.map((exp, index) => (
          <>
          <div className="preview-experience-dates">
            <p><strong> {exp.positionTitle} </strong></p>
            <p> {exp.positionStartDate} - {exp.positionEndDate} </p>
          </div>        
          <div>
            <p>
              {exp.companyName}
              {exp.responsibilities.replace(/-/g, "\n -")}
            </p>
          </div>
          </>
        ))}
    </div>
  </div>
  </>
  )
}

export default App

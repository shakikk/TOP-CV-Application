import { useState } from 'react'
import './App.css'
import Profile from './components/Profile'
import Education from './components/Education'
import Experience from './components/Experience'

function App(){
  const [name, setName] = useState('Shakik Khan');
  const [email, setEmail] = useState('Shakik03@gmail.com');
  const [phone, setPhone] = useState('07791273884');

  const [school, setSchool] = useState('Some School');
  const [studyTitle, setStudyTitle] = useState('Computer Science');
  const [studyStartDate, setStudyStartDate] = useState('01/2022');
  const [studyEndDate, setStudyEndDate] = useState('01/2025');

  const [companyName, setCompanyName] = useState('Babylon');
  const [positionTitle, setPositionTitle] = useState('Technical Manager');
  const [responsibilities, setResponsibilities] = useState('do stuff');
  const [positionStartDate, setPositionStartDate] = useState('06/2022');
  const [positionEndDate, setPositionEndDate] = useState('06/2025');

  return(
  <>
  <div className="forms">
    <Profile 
      name={name}
      email={email}
      phone={phone}
      setName={setName}
      setEmail={setEmail}
      setPhone={setPhone} 
    />
    <Education 
      school={school}
      studyTitle={studyTitle}
      studyStartDate={studyStartDate}
      studyEndDate={studyEndDate}
      setSchool={setSchool}
      setStudyTitle={setStudyTitle}
      setStudyStartDate={setStudyStartDate}
      setStudyEndDate={setStudyEndDate}
    />
    <Experience 
      companyName={companyName}
      positionTitle={positionTitle}
      responsibilities={responsibilities}
      positionStartDate={positionStartDate}
      positionEndDate={positionEndDate}
      setCompanyName={setCompanyName}
      setPositionTitle={setPositionTitle}
      setResponsibilities={setResponsibilities}
      setPositionStartDate={setPositionStartDate}
      setPositionEndDate={setPositionEndDate}
    />
  </div>

  <div className="preview">
    <div className="profile">
      <h2>{name}</h2>
      <div className="contact">
        <p> 🖁 {phone} </p>
        <p>  💌 {email} </p>
      </div>
    </div>

    <div className="education">
      <h4 className="preview-section-title"> Education </h4>
      <div className="preview-study-dates">
        <p> {studyTitle} </p>
        <p> {studyStartDate} - {studyEndDate} </p>
      </div>
      <p> {school} </p>
    </div>

    <div className="experience">
      <h4 className="preview-section-title"> Experience </h4>
      <div className="preview-experience-dates">
        <p> {positionTitle} </p>
        <p> {positionStartDate} - {positionEndDate} </p>
      </div>
      <p> {companyName} </p>
      <p> {responsibilities} </p>
    </div>
  </div>
  </>
  )
}

export default App

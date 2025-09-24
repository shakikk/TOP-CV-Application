function Experience({companyName, positionTitle, responsibilities, experienceStartDate, experienceEndDate, setCompanyName, setPositionTitle, setResponsibilities, setPositionStartDate, setPositionEndDate}){
  return(
  <>
  <section  className="form-card" >
    <div>
      <h3> Experience </h3>
    </div>
    <form>
      <label>Company Name:
        <input value={companyName} onChange={(e => setCompanyName(e.target.value))}></input>
      </label>

      <label>Position Title: 
        <input value={positionTitle} onChange={(e => setPositionTitle(e.target.value))}></input>
      </label>

      <label>Responsibilities: 
        <textarea value={responsibilities} onChange={(e => setResponsibilities(e.target.value))}></textarea>
      </label>

      <label>Start Date:
        <input value={experienceStartDate} onChange={(e => setPositionStartDate(e.target.value))}></input>
      </label>

      <label>End Date:
        <input value={experienceEndDate} onChange={(e => setPositionEndDate(e.target.value))}></input>
      </label>
    </form>
    <button> Add Another Experience </button>
  </section>
  </>
  )
}

export default Experience
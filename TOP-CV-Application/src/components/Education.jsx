function Education({setSchool, setStudyTitle, setStudyStartDate, setStudyEndDate}){
  return(
    <>
    <section>
      <h3> Education </h3>
      <form className="form-card">
        <label>School Name:
          <input onChange={(e => setSchool(e.target.value))}></input>
        </label>

        <label>Title of Study:
          <input onChange={(e => setStudyTitle(e.target.value))}></input>
        </label>

        <label>Start Date:
          <input onChange={(e => setStudyStartDate(e.target.value))}></input>
        </label>

        <label>End Date:
          <input onChange={(e => setStudyEndDate(e.target.value))}></input>
        </label>
      </form>
    </section>
    </>
  )
}

export default Education
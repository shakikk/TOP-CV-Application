function Education({education, setEducation}){

  const handleChange = (index, field, value) => {
    setEducation(prev => 
      prev.map((edu, i) =>
        i === index ? {...edu, [field]: value} : edu
      )
    );
  };

  const addEducation = () => {
    setEducation(prev => [
      ...prev,
      {school: "", studyTitle: "", studyStartDate: "", studyEndDate: "", isEditing: true}
    ])
  }

  const removeEducation = (index) => {
    setEducation(prev => prev.filter((_, i) => i !== index));
  }

  return(
    <>
    <section>
      {education.map((edu, index) => (
        <>
        <div className="form-title">
          <h3> Education {index+1} </h3>
          <button 
            type="button"
            className="edit-button"
            onClick={() => handleChange(index, "isEditing", !edu.isEditing)}
          > 
            {edu.isEditing ? "Save" : "Edit"} 
          </button>
        </div>
        {edu.isEditing ?
        <form key={index} className="form-card">
          <button 
            type="button"
            className="delete-button" 
            onClick={() => {removeEducation(index)}}
          > 
            × 
          </button>
          <label>School Name:
            <input 
              value={edu.school}
              onChange={(e => handleChange(index, "school", e.target.value))}>
            </input>
          </label>

          <label>Title of Study:
            <input 
              value={edu.studyTitle}
              onChange={(e => handleChange(index, "studyTitle", e.target.value))}></input>
          </label>

          
          <label>Start Date:
            <input 
              value={edu.studyStartDate}
              onChange={(e => handleChange(index, "studyStartDate", e.target.value))}>
            </input>
          </label>

          <label>End Date:
            <input 
              value={edu.studyEndDate}
              onChange={(e => handleChange(index, "studyEndDate", e.target.value))}>  
            </input>
          </label>
        </form>
        : ""}
        <br></br>
        </>
      ))}
      <button className="add-button" onClick={addEducation}> Add Education </button>
    </section>
    </>
  )
}

export default Education
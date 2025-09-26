function Experience({experience, setExperience}){
  const handleChange = (index, field, value) => {
    setExperience(prev => 
      prev.map((exp, i) => 
        i === index ? {...exp, [field]: value} : exp
      )
    );
  };

  const addExperience = () => {
    setExperience(prev => [
      ...prev,
      {companyName: "", positionTitle: "", responsibilities: "", positionStartDate: "", positionEndDate: "", isEditing: true}
    ]);
  }

  const removeExperience = (index) => {
    setExperience(prev => prev.filter((_, i) => i !== index));
  }

  
  return(
  <>
  <section>
    {experience.map((exp, index) => (
    <>
    <div div className="form-title">
      <h3> Experience {index+1} </h3>
      <button 
        type="button"
        className="edit-button"
        onClick={() => handleChange(index, "isEditing", !exp.isEditing)}
      > 
        {exp.isEditing ? "Save" : "Edit"} 
      </button>
    </div>
    {exp.isEditing ?
    <form key={index} className="form-card">
      <button 
        type="button"
        className="delete-button" 
        onClick={() => removeExperience(index)}
      > 
        ×
      </button>
      <label>
        Company Name:
        <input 
          value={exp.companyName} 
          onChange={(e => handleChange(index, "companyName", e.target.value))}>
        </input>
      </label>

      <label>
        Position Title: 
        <input 
          value={exp.positionTitle} 
          onChange={(e => handleChange(index, "positionTitle", e.target.value))}>
        </input>
      </label>

      <label>
        Responsibilities: 
        <textarea
          resize="none"
          value={exp.responsibilities}
          onChange={(e => handleChange(index, "responsibilities", e.target.value))}>
        </textarea>
      </label>

      <label>
        Start Date:
        <input 
          value={exp.positionStartDate} 
          onChange={(e => handleChange(index, "positionStartDate", e.target.value))}>
        </input>
      </label>

      <label>
        End Date:
        <input 
          value={exp.positionEndDate} 
          onChange={(e => handleChange(index, "positionEndDate", e.target.value))}>
        </input>
      </label>
    </form>
    : ""}
    <br></br>
    </>
    ))}
    <button className="add-button" onClick={addExperience}> Add Experience </button>
  </section>
  </>
  )
}

export default Experience
function Profile({profile, setProfile}) {
  const handleChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value,
    }));
  }

  return( 
    <>
    <section>
      <div className="form-title" id="profile-title">
        <h3> Profile </h3>
        <button 
          type="button"
          className="edit-button"
          onClick={() => handleChange("isEditing", !profile.isEditing)}
        > 
          {profile.isEditing ? "Save" : "Edit"} 
        </button>
      </div>
      {profile.isEditing ?
      <form className="form-card">
        <div>
          <label> 
            Name:
            <input 
              value={profile.name} 
              onChange={(e => handleChange("name", e.target.value))}
            >
            </input>
          </label>
        </div>

        <label> 
          Email:
          <input 
            value={profile.email} 
            onChange={(e => handleChange("email", e.target.value))}>
          </input>
        </label>

        <label> 
          Phone Number:
          <input 
            value={profile.phone} 
            onChange={(e => handleChange("phone", e.target.value))}>
          </input>
        </label>
      </form>
    : ""}
    </section>
    </>
  )
}

export default Profile
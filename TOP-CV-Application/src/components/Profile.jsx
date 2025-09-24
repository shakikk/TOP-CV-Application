function Profile({name, email, phone, setName, setEmail, setPhone}) {
  return( 
    <>
    <section>
      <h3> Profile </h3>
      <form className="form-card">
        <div>
          <label> Name:
            <input value={name} onChange={(e => setName(e.target.value))}></input>
          </label>
        </div>

        <label> Email:
          <input type="email" value={email} onChange={(e => setEmail(e.target.value))}></input>
        </label>

        <label> Phone Number:
          <input value={phone} onChange={(e => setPhone(e.target.value))}></input>
        </label>

      </form>
    </section>
    </>
  )
}

export default Profile
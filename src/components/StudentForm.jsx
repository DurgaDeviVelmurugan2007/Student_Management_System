
function StudentForm({
  form,
  errors,
  editingId,
  handleChange,
  handleSubmit,
  resetForm,
}) {
  return (
    <section className="student-section">
      <h2>
        {editingId !== null
          ? "Edit Student Details"
          : "Student Registration"}
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        <label>Full Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter full name"
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Email Address</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Phone Number</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter mobile number"
        />
        {errors.phone && <p className="error">{errors.phone}</p>}

        <label>Gender</label>
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        {errors.gender && <p className="error">{errors.gender}</p>}

        <label>Course</label>
        <select
          name="course"
          value={form.course}
          onChange={handleChange}
        >
          <option value="">Select Course</option>
          <option value="BCA">BCA</option>
          <option value="BSc Computer Science">
            BSc Computer Science
          </option>
          <option value="BCom">BCom</option>
          <option value="BBA">BBA</option>
          <option value="MCA">MCA</option>
        </select>
        {errors.course && <p className="error">{errors.course}</p>}

        <label>Address</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Enter address"
        />
        {errors.address && <p className="error">{errors.address}</p>}

        <button type="submit">
          {editingId !== null ? "Update Student" : "Register Student"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>
    </section>
  );
}

export default StudentForm;

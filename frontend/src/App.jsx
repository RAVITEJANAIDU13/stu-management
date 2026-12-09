
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/grievances";

function App() {
  const [grievances, setGrievances] = useState([]);

  const [form, setForm] = useState({
    studentId: "",
    studentName: "",
    category: "",
    subject: "",
    description: ""
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Fetch grievances from MySQL
  const fetchGrievances = async () => {
    try {
      const response = await axios.get(API);
      setGrievances(response.data);
    } catch (error) {
      console.error("Error fetching grievances:", error);
    }
  };

  useEffect(() => {
    fetchGrievances();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Submit grievance
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(API, form);

      alert("Grievance submitted successfully!");

      setForm({
        studentId: "",
        studentName: "",
        category: "",
        subject: "",
        description: ""
      });

      fetchGrievances();

    } catch (error) {
      alert("Error submitting grievance");
      console.error(error);
    }
  };

  // Update status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/${id}`, { status });
      fetchGrievances();
    } catch (error) {
      alert("Error updating status");
      console.error(error);
    }
  };

  // Delete grievance
  const deleteGrievance = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      fetchGrievances();
    } catch (error) {
      alert("Error deleting grievance");
      console.error(error);
    }
  };

const filteredGrievances = grievances.filter((g) => {
    const matchesStatus =
      filter === "All" || g.status === filter;

    const matchesSearch =
      g.student_name.toLowerCase().includes(search.toLowerCase()) ||
      g.student_id.toLowerCase().includes(search.toLowerCase()) ||
      g.subject.toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
});
  return (
    <div className="container">

      <header>
        <h1>Student Grievance Management System</h1>
        <p>Submit and manage your grievances easily</p>
      </header>

      <div className="dashboard">

        <div className="card">
          <h3>Total Grievances</h3>
          <h2>{grievances.length}</h2>
        </div>

        <div className="card">
          <h3>Pending</h3>
          <h2>{grievances.filter(g => g.status === "Pending").length}</h2>
        </div>

        <div className="card">
          <h3>In Progress</h3>
          <h2>{grievances.filter(g => g.status === "In Progress").length}</h2>
        </div>

        <div className="card">
          <h3>Resolved</h3>
          <h2>{grievances.filter(g => g.status === "Resolved").length}</h2>
        </div>

      </div>

      <section className="form-section">

        <h2>Submit Your Grievance</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="studentId"
            placeholder="Student ID"
            value={form.studentId}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={form.studentName}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option>Academic</option>
            <option>Hostel</option>
            <option>Infrastructure</option>
            <option>Examination</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            name="subject"
            placeholder="Grievance Subject"
            value={form.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Describe your grievance"
            value={form.description}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit Grievance</button>

        </form>

      </section>

      <section className="table-section">

        <h2>Grievance Records</h2>
        <input
  type="text"
  placeholder="Search by Student ID, Name or Subject"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>

        <table>

          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredGrievances.map((g) => (
              <tr key={g.id}>
                <td>{g.student_id}</td>
                <td>{g.student_name}</td>
                <td>{g.category}</td>
                <td>{g.subject}</td>
                <td>{g.status}</td>

                <td>
                  <select
                    value={g.status}
                    onChange={(e) =>
                      updateStatus(g.id, e.target.value)
                    }
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                  </select>

                  <button
                    className="delete"
                    onClick={() => deleteGrievance(g.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </section>

    </div>
  );
}

export default App;

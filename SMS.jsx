import React, { useState, useEffect } from "react";
import "./SMS.css";

export default function SMS() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", course: "", fees: "" });
  const [editingId, setEditingId] = useState(null);

  // Fetch students
  useEffect(() => {
    fetch("http://localhost:3000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add student
  const addStudent = () => {
    fetch("http://localhost:3000/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((newStudent) => {
        setStudents([...students, newStudent]);
        setForm({ name: "", course: "", fees: "" });
      });
  };

  // Delete student
  const deleteStudent = (id) => {
    fetch(`http://localhost:3000/students/${id}`, {
      method: "DELETE",
    }).then(() => {
      setStudents(students.filter((s) => s.id !== id));
    });
  };

  // Edit student
  const startEdit = (student) => {
    setEditingId(student.id);
    setForm(student);
  };

  // Update student
  const updateStudent = () => {
    fetch(`http://localhost:3000/students/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((updated) => {
        setStudents(
          students.map((s) => (s.id === editingId ? updated : s))
        );
        setForm({ name: "", course: "", fees: "" });
        setEditingId(null);
      });
  };

  return (
    <div className="container">
      <h2>Student Management System</h2>

      <div className="form">
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
        />
        <input
          type="number"
          name="fees"
          placeholder="Fees"
          value={form.fees}
          onChange={handleChange}
        />
        {editingId ? (
          <button className="update" onClick={updateStudent}>
            Update
          </button>
        ) : (
          <button className="add" onClick={addStudent}>
            Add
          </button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Fees</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td>₹{s.fees}</td>
              <td>
                <button className="edit" onClick={() => startEdit(s)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteStudent(s.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



// import React, { useState, useEffect } from "react";
// import "./SMS.css";

// export default function SMS() {
//   const [students, setStudents] = useState([]);
//   const [form, setForm] = useState({ name: "", course: "", fees: "" });
//   const [editingId, setEditingId] = useState(null);

//   // Fetch students
//   useEffect(() => {
//     fetch("http://localhost:3000/students")
//       .then((res) => res.json())
//       .then((data) => setStudents(data));
//   }, []);

//   // Handle input change
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // Add student with custom ID
//   const addStudent = () => {
//     // Find next ID (max id + 1)
//     const nextId =
//       students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1;

//     const newStudent = { id: nextId, ...form };

//     fetch("http://localhost:3000/students", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(newStudent),
//     })
//       .then((res) => res.json())
//       .then((savedStudent) => {
//         setStudents([...students, savedStudent]);
//         setForm({ name: "", course: "", fees: "" });
//       });
//   };

//   // Delete student and reassign IDs sequentially
//   const deleteStudent = (id) => {
//     fetch(`http://localhost:3000/students/${id}`, {
//       method: "DELETE",
//     }).then(() => {
//       const updatedStudents = students
//         .filter((s) => s.id !== id)
//         .map((s, index) => ({ ...s, id: index + 1 })); // reassign IDs from 1

//       // Update DB with new sequential IDs
//       updatedStudents.forEach((s) => {
//         fetch(`http://localhost:3000/students/${s.id}`, {
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(s),
//         });
//       });

//       setStudents(updatedStudents);
//     });
//   };

//   // Edit student
//   const startEdit = (student) => {
//     setEditingId(student.id);
//     setForm(student);
//   };

//   // Update student
//   const updateStudent = () => {
//     fetch(`http://localhost:3000/students/${editingId}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     })
//       .then((res) => res.json())
//       .then((updated) => {
//         setStudents(students.map((s) => (s.id === editingId ? updated : s)));
//         setForm({ name: "", course: "", fees: "" });
//         setEditingId(null);
//       });
//   };

//   return (
//     <div className="container">
//       <h2>Student Management System</h2>

//       <div className="form">
//         <input
//           type="text"
//           name="name"
//           placeholder="Student Name"
//           value={form.name}
//           onChange={handleChange}
//         />
//         <input
//           type="text"
//           name="course"
//           placeholder="Course"
//           value={form.course}
//           onChange={handleChange}
//         />
//         <input
//           type="number"
//           name="fees"
//           placeholder="Fees"
//           value={form.fees}
//           onChange={handleChange}
//         />
//         {editingId ? (
//           <button className="update" onClick={updateStudent}>
//             Update
//           </button>
//         ) : (
//           <button className="add" onClick={addStudent}>
//             Add
//           </button>
//         )}
//       </div>

//       <table>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Course</th>
//             <th>Fees</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {students.map((s) => (
//             <tr key={s.id}>
//               <td>{s.id}</td>
//               <td>{s.name}</td>
//               <td>{s.course}</td>
//               <td>₹{s.fees}</td>
//               <td>
//                 <button className="edit" onClick={() => startEdit(s)}>
//                   Edit
//                 </button>
//                 <button className="delete" onClick={() => deleteStudent(s.id)}>
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

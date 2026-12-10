import React, { useState } from "react";
import "./App.css";

function App() {

    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [rollId, setRollId] = useState("");
    const [department, setDepartment] = useState("");
    const [email, setEmail] = useState("");
    const [editId, setEditId] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId === null) {

            const newStudent = {
                id: Date.now(),
                name: name,
                rollId: rollId,
                department: department,
                email: email
            };

            setStudents([...students, newStudent]);

        } else {

            const updatedStudents = students.map((student) =>
                student.id === editId
                    ? {
                        ...student,
                        name: name,
                        rollId: rollId,
                        department: department,
                        email: email
                    }
                    : student
            );

            setStudents(updatedStudents);
            setEditId(null);
        }

        setName("");
        setRollId("");
        setDepartment("");
        setEmail("");
    };

    const handleEdit = (student) => {
        setName(student.name);
        setRollId(student.rollId);
        setDepartment(student.department);
        setEmail(student.email);
        setEditId(student.id);
    };

    const handleDelete = (id) => {
        const filteredStudents = students.filter(
            (student) => student.id !== id
        );

        setStudents(filteredStudents);
    };

    return (
        <main className="crud-page">
            <section className="container">
                <header className="crud-header">
                    <span className="crud-eyebrow">STUDENT DIRECTORY</span>
                    <h1>Student CRUD App</h1>
                    <p>Add, update, and manage student records.</p>
                </header>

                <form className="student-form" onSubmit={handleSubmit}>
                    <label className="form-field">
                        <span>Student name</span>
                        <input
                            type="text"
                            placeholder="Enter student name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </label>

                    <label className="form-field">
                        <span>Student roll ID</span>
                        <input
                            type="text"
                            placeholder="e.g. 24CS101"
                            value={rollId}
                            onChange={(e) => setRollId(e.target.value)}
                            required
                        />
                    </label>

                    <label className="form-field">
                        <span>Department</span>
                        <input
                            type="text"
                            placeholder="e.g. Computer Science"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            required
                        />
                    </label>

                    <label className="form-field">
                        <span>Student email ID</span>
                        <input
                            type="email"
                            placeholder="Enter student email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </label>

                    <button className="primary-button" type="submit">
                        {editId === null ? "Add student" : "Update student"}
                    </button>
                </form>

                <div className="student-list-heading">
                    <h2>Student List</h2>
                    <span className="student-count">
                        {students.length}{" "}
                        {students.length === 1 ? "student" : "students"}
                    </span>
                </div>

                {students.length === 0 ? (
                    <p className="empty-state">
                        No student records yet. Add one using the form above.
                    </p>
                ) : (
                    <div className="student-list">
                        {students.map((student) => (
                            <article className="student" key={student.id}>
                                <div className="student-details">
                                    <p>
                                        <span>Name</span>
                                        {student.name}
                                    </p>
                                    <p>
                                        <span>Roll ID</span>
                                        {student.rollId}
                                    </p>
                                    <p>
                                        <span>Department</span>
                                        {student.department}
                                    </p>
                                    <p>
                                        <span>Email</span>
                                        {student.email}
                                    </p>
                                </div>

                                <div className="student-actions">
                                    <button
                                        className="edit-button"
                                        type="button"
                                        onClick={() => handleEdit(student)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="delete-button"
                                        type="button"
                                        onClick={() => handleDelete(student.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default App;
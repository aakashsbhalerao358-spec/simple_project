
import React, { useState } from "react";


function Crud() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [editId, setEditId] = useState(null);

    //Create and Update

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editId === null) {
            //CREATE
            const newStudent = {
                id: Date.now(),
                name: name,
            };
            setStudents([...students, newStudent]);
        } else {
            //UPDATE
            const updatedStudents = students.map((stu) =>
                stu.id === editId ? { ...stu, name } : stu,
            );
            setStudents(updatedStudents);
            setEditId(null);


        }
        setName("");
    };

    //DELETE
    const deleteStudent = (id) => {
        const filtered = students.filter((stu) => stu.id !== id);
        setStudents(filtered);
    };
    
    //EDIT
    const editStudent = (setStudents) => {
        setName(students.name);
        setEditId(students.id);
    };

    return (
        <div class="crud" style={{ padding: "20px" }}>
            <h2>CRUD USING STATE</h2>
            <form action="" onSubmit={handleSubmit}>
                <input type="text"
                    placeholder="Enter Student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required />
                <button type="submit">
                    {editId === null ? "Add" : "Update"}
                </button>

                <ul>
                    {students.map((stu) => (
                        <li key={stu.id}>
                            {stu.name}
                            <button onClick={() => editStudent(stu)}>Edit</button>
                            <button onClick={() => deleteStudent(stu.id)}>Delet</button>
                        </li>
                    ))}
                </ul>

            </form>

        </div>
    );

}

export default Crud;
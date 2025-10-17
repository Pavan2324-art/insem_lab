import React, { useState } from "react";
export default function AttendanceTracker() {
  const students = ["Pavan", "Neeraj", "Raja", "Kiran", "Vijay"];
  const [attendance, setAttendance] = useState(
    new Array(students.length).fill(false)
  );
  const handleCheckboxChange = (index) => {
    const updatedAttendance = [...attendance];
    updatedAttendance[index] = !updatedAttendance[index];
    setAttendance(updatedAttendance);
  };
  const totalPresent = attendance.filter(Boolean).length;
  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>Attendance Tracker</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((student, index) => (
          <li key={index}>
            <label>
              <input
                type="checkbox"
                checked={attendance[index]}
                onChange={() => handleCheckboxChange(index)}
              />
              {student}
            </label>
          </li>
        ))}
      </ul>
      <h3>
       Total Present: {totalPresent} / {students.length}
      </h3>
    </div>
  );
}

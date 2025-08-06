import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TeacherList.css";
import CreateModal from "./CreateModal";

const TeacherPositionList = () => {
  const [teachers, setTeachers] = useState([]);
  const [showDrawer, setShowDrawer] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/teacher-positions"
        );
        setTeachers(res.data.data.teacherPositions);
      } catch (error) {
        console.error("Lỗi khi lấy giáo viên: ", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="teacher-container">
      <div className="top-bar">
        <button className="create-btn" onClick={() => setShowDrawer(true)}>
          ➕ Tạo mới
        </button>
      </div>
      <table className="teacher-table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Mã</th>
            <th>Tên</th>
            <th>Trạng thái</th>
            <th>Mô tả</th>
          </tr>
        </thead>
        <tbody>
          {teachers.length > 0 ? (
            teachers.map((t, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{t.code}</td>
                <td>{t.name}</td>
                <span className="status active">Hoạt động</span>
                <td>{t.des}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                Không có dữ liệu
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {showDrawer && <CreateModal onClose={() => setShowDrawer(false)} />}
    </div>
  );
};

export default TeacherPositionList;

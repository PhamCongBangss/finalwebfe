import React, { useState } from "react";
import "./CreateTeacher.css";
import axios from "axios";

const CreateTeacher = ({ onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    birthDate: "",
    phoneNumber: "",
    email: "",
    address: "",
    identityNumber: "",
    position: "",
    degrees: [],
  });

  const [degree, setDegree] = useState({
    level: "",
    school: "",
    major: "",
    status: "",
    graduated: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDegreeChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDegree({ ...degree, [name]: type === "checkbox" ? checked : value });
  };

  const addDegree = () => {
    setFormData({
      ...formData,
      degrees: [...formData.degrees, degree],
    });
    setDegree({
      level: "",
      school: "",
      major: "",
      status: "",
      graduated: false,
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/teachers",
        formData
      );
      console.log("Form submitted:", response.data);

      // Nếu cần: reset form hoặc đóng modal
      alert("Tạo giáo viên thành công!");
      if (onClose) onClose();
    } catch (error) {
      console.error("Lỗi khi tạo giáo viên:", error);
      alert("Tạo giáo viên thất bại!");
    }
  };

  const handleClose = () => {
    if (onClose) onClose(); // gọi hàm đóng nếu được truyền từ cha
  };

  return (
    <div className="create-teacher-overlay">
      <div className="create-teacher-form">
        {/* nút đóng */}
        <button className="close-button" onClick={handleClose}>
          ×
        </button>

        <h2>Tạo thông tin giáo viên</h2>

        {/* avatar + upload */}
        <div className="avatar-upload">
          <div className="avatar">👨‍🏫</div>
          <div className="upload-box">
            <p>Upload file</p>
            <button>Chọn ảnh</button>
          </div>
        </div>

        {/* Thông tin cá nhân */}
        <div className="section">
          <h4>Thông tin cá nhân</h4>
          <div className="grid">
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Họ và tên"
            />
            <input
              name="birthDate"
              type="date"
              value={formData.birthDate}
              onChange={handleChange}
            />
            <input
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Số điện thoại"
            />
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <input
              name="identityNumber"
              value={formData.identityNumber}
              onChange={handleChange}
              placeholder="Số CCCD"
            />
            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Địa chỉ"
            />
          </div>
        </div>

        {/* Công tác */}
        <div className="section">
          <h4>Thông tin công tác</h4>
          <select
            name="position"
            value={formData.position}
            onChange={handleChange}
          >
            <option value="">Chọn vị trí</option>
            <option value="Giảng viên">Giảng viên</option>
            <option value="Trợ giảng">Trợ giảng</option>
            <option value="Chuyên viên">Chuyên viên</option>
          </select>
        </div>

        {/* Học vị */}
        <div className="section">
          <h4>Học vị</h4>
          <div className="grid">
            <input
              name="level"
              value={degree.level}
              onChange={handleDegreeChange}
              placeholder="Bậc"
            />
            <input
              name="school"
              value={degree.school}
              onChange={handleDegreeChange}
              placeholder="Trường"
            />
            <input
              name="major"
              value={degree.major}
              onChange={handleDegreeChange}
              placeholder="Chuyên ngành"
            />
            <input
              name="status"
              value={degree.status}
              onChange={handleDegreeChange}
              placeholder="Trạng thái"
            />
            <label>
              Tốt nghiệp{" "}
              <input
                type="checkbox"
                name="graduated"
                checked={degree.graduated}
                onChange={handleDegreeChange}
              />
            </label>
            <button onClick={addDegree}>Thêm</button>
          </div>

          <table className="degree-table">
            <thead>
              <tr>
                <th>Bậc</th>
                <th>Trường</th>
                <th>Chuyên ngành</th>
                <th>Trạng thái</th>
                <th>Tốt nghiệp</th>
              </tr>
            </thead>
            <tbody>
              {formData.degrees.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    Trống
                  </td>
                </tr>
              ) : (
                formData.degrees.map((deg, index) => (
                  <tr key={index}>
                    <td>{deg.level}</td>
                    <td>{deg.school}</td>
                    <td>{deg.major}</td>
                    <td>{deg.status}</td>
                    <td>{deg.graduated ? "✔" : "✘"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="form-footer">
          <button className="submit-button" onClick={handleSubmit}>
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateTeacher;

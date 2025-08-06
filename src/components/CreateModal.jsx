import React, { useState } from "react";
import axios from "axios";

const CreateModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    des: "",
    status: "active",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStatusChange = (status) => {
    setFormData({ ...formData, status });
  };

  const handleSubmit = async () => {
    console.log(formData);
    try {
      await axios.post("http://localhost:5000/api/teacher-positions", formData);
      onClose();
    } catch (error) {
      console.error("Lỗi khi tạo vị trí:", error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>Vị trí công tác</h3>
          <button onClick={onClose} className="close-btn">
            ×
          </button>
        </div>

        <div className="modal-body">
          <label>
            * Mã
            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
            />
          </label>
          <label>
            * Tên
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </label>
          <label>
            * Mô tả
            <textarea name="des" value={formData.des} onChange={handleChange} />
          </label>
          <label>
            * Trạng thái
            <div className="status-buttons">
              <button
                className={formData.status === "active" ? "active" : ""}
                onClick={() => handleStatusChange("active")}
              >
                Hoạt động
              </button>
              <button
                className={formData.status === "inactive" ? "inactive" : ""}
                onClick={() => handleStatusChange("inactive")}
              >
                Ngừng
              </button>
            </div>
          </label>
        </div>

        <div className="modal-footer">
          <button onClick={handleSubmit} className="save-btn">
            💾 Lưu
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateModal;

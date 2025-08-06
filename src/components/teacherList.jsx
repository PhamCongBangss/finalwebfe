import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TeacherList.css";
import CreateTeacher from "./createTeacher";

const TeacherList = () => {
  const [teachers, setTeachers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [showDrawer, setShowDrawer] = useState(false);

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/teachers?page=${currentPage}&limit=${pageSize}`
      );
      setTeachers(res.data.data.teachers);
      setTotalPages(res.data.totalPages);
      setTotalItems(res.data.totalItems);
      setCurrentPage(res.data.currentPage);
    } catch (error) {
      console.error("Lỗi khi lấy giáo viên: ", error);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, [currentPage, pageSize]);

  const handlePageChange = (page) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handlePageSizeChange = (e) => {
    setPageSize(parseInt(e.target.value));
    setCurrentPage(1);
  };

  const getAddressProvince = (address = "") => {
    if (address.includes(",")) {
      const parts = address.split(",");
      return parts[parts.length - 1].trim();
    }
    return address;
  };

  const handleCloseDrawler = () => {
    setShowDrawer(false);
  };

  return (
    <div className="teacher-container">
      <div className="top-bar">
        <button className="create-btn" onClick={() => setShowDrawer(true)}>
          ➕ Tạo mới
        </button>
      </div>

      {showDrawer && <CreateTeacher onClose={handleCloseDrawler} />}
      <table className="teacher-table">
        <thead>
          <tr>
            <th>Mã</th>
            <th>Giáo viên</th>
            <th>Trình độ (cao nhất)</th>
            <th>Bộ môn</th>
            <th>TT Công tác</th>
            <th>Địa chỉ</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {teachers.length > 0 ? (
            teachers.map((t, index) => (
              <tr key={index}>
                <td>{t.code}</td>
                <td>
                  <div className="teacher-info">
                    <img src="../../public/avt.jpg" alt="avatar" />
                    <div>
                      <div className="teacher-name">{t.userId?.name}</div>
                      <div className="teacher-email">{t.userId?.email}</div>
                      <div className="teacher-phone">
                        {t.userId?.phoneNumber}
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  Bậc: {t.degrees?.[0]?.type || "N/A"} <br />
                  Chuyên ngành: {t.degrees?.[0]?.major || "N/A"}
                </td>
                <td>N/A</td>
                <td>Giáo viên bộ môn</td>
                <td>{getAddressProvince(t.userId?.address)}</td>
                <td>
                  <span className="status active">Đang công tác</span>
                </td>
                <td>
                  <button className="detail-btn">👁️ Chi tiết</button>
                </td>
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

      {totalPages > 0 && (
        <div className="pagination-container">
          <span className="total-count">Tổng: {totalItems}</span>

          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            &lt;
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
              onClick={() => handlePageChange(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>

          <select
            className="limit"
            value={pageSize}
            onChange={handlePageSizeChange}
          >
            <option value={5}>5 / trang</option>
            <option value={10}>10 / trang</option>
            <option value={20}>20 / trang</option>
          </select>
        </div>
      )}
    </div>
  );
};

export default TeacherList;

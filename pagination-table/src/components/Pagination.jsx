import React, { useState } from "react";

const Pagination = ({ data }) => {
  const [currentIndex, setCurrentIndex] = useState(1);

  const pagePerUser = 10;
  const totalPage = data.length / pagePerUser;
  const startIndex = (currentIndex - 1) * pagePerUser;
  const paginatedData = data.slice(startIndex, startIndex + pagePerUser);
  return (
    <div>
      <table>
        <thead>
          <tr>
            <td>id</td>
            <td>name</td>
            <td>email</td>
            <td>age</td>
          </tr>
        </thead>
        <tbody>
          {paginatedData.length == 0 ? (
            <tr>
              <td>No Data Available</td>
            </tr>
          ) : (
            paginatedData.map((data) => (
              <tr key={data.id}>
                <td>{data.id}</td>
                <td>{data.name}</td>
                <td>{data.email}</td>
                <td>{data.age}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div>
        <button
          onClick={() => setCurrentIndex((p) => Math.max(p - 1, 1))}
          disabled={currentIndex == 1}
        >
          left
        </button>
        <span>
          {currentIndex}/{totalPage}
        </span>
        <button
          onClick={() => setCurrentIndex((p) => Math.min(p + 1, totalPage))}
          disabled={currentIndex == totalPage}
        >
          right
        </button>
      </div>
    </div>
  );
};

export default Pagination;

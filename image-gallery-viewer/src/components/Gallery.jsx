import React, { useState } from "react";
import images from "../data/image";

const Gallery = () => {
  const [selectindex, setSelectIndex] = useState(null);
  return (
    <div>
      <div>
        {images.map((img, i) => (
          <img src={img.src} key={img.id} onClick={() => setSelectIndex(i)} />
        ))}
      </div>
      {selectindex !== null && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <button
            onClick={() =>
              setSelectIndex((selectindex - 1 + images.length) % images.length)
            }
          >
            Left
          </button>
          <img src={images[selectindex].src} alt="" />
          <button
            onClick={() =>
              setSelectIndex((selectindex - 1 + images.length) % images.length)
            }
          >
            Right
          </button>
          <span onClick={() => setSelectIndex(null)}>X</span>
        </div>
      )}
    </div>
  );
};

export default Gallery;

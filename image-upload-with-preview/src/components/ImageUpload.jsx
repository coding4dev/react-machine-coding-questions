import React, { useState } from "react";

const ImageUpload = () => {
  const [image, setImage] = useState(null);
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImage(null);
    }
  };
  return (
    <div>
      <h1>Upload Image</h1>
      <input type="file" accept="image/*" onChange={handleUpload} />
      {image && (
        <div>
          <h1>Image Preview</h1>
          <img src={image} alt="preview" width="300" />
        </div>
      )}
    </div>
  );
};

export default ImageUpload;

import React, { useState } from "react";

const formSchema = [
  { label: "Name", type: "text", name: "name" },
  { label: "Age", type: "number", name: "age" },
  { label: "Subscribe to Newsletter", type: "checkbox", name: "subscribe" },
];

const DynamicForm = () => {
  const initialState = formSchema.reduce((acc, field) => {
    acc[field.name] = field.type === "checkbox" ? false : "";
    return acc;
  }, {});

  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    setFormData(initialState);
  };

  return (
    <form onSubmit={handleSubmit}>
      {formSchema.map(({ label, type, name }) => (
        <div key={name} style={{ marginBottom: "10px" }}>
          <label>
            {label}:
            {type === "checkbox" ? (
              <input
                type={type}
                name={name}
                checked={formData[name]}
                onChange={handleChange}
              />
            ) : (
              <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
              />
            )}
          </label>
        </div>
      ))}
      <button type="submit">Submit</button>
    </form>
  );
};

export default DynamicForm;

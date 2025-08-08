import React, { useEffect, useState } from "react";

const SearchBox = ({ users }) => {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [debounceQuery, setDebounceQuery] = useState(query);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceQuery(query);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [query]);

  useEffect(() => {
    if (debounceQuery) {
      const result = users.filter((user) =>
        user.toLowerCase().includes(debounceQuery.toLowerCase())
      );
      setFiltered(result);
    } else {
      setFiltered([]);
    }
  }, [debounceQuery, users]);

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search Here"
        value={query}
        onChange={handleChange}
      />
      {filtered.length > 0 && (
        <ul>
          {filtered.map((user, index) => (
            <li key={index}>{user}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBox;

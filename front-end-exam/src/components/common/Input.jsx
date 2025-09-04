import React from 'react';

const Input = ({ type, id, value, onChange, placeholder, ...props }) => {
  return (
    <input
      type={type}
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="custom-input"
      {...props}
    />
  );
};

export default Input;
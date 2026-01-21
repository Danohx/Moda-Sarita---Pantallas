import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => (
  <div className="input-container">
    {label && <label className="input-label">{label}</label>}
    <input 
      className={`input-field ${className}`}
      {...props}
    />
  </div>
);
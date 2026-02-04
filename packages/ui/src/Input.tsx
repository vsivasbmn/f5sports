import React from 'react';

interface InputProps {
  label?: string;
  type?: string;
  name?: string;
  value?: string;
  placeholder?: string;
  onChange?: (v: string) => void;
}

export const Input: React.FC<InputProps> = ({ label, type = 'text', name, value, placeholder, onChange }) => {
  return (
    <label style={{display:'block',marginBottom:12}}>
      {label && <div style={{marginBottom:6,fontSize:13,color:'#222'}}>{label}</div>}
      <input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange && onChange(e.target.value)}
        style={{padding:10,borderRadius:6,border:'1px solid #ddd',width:'100%'}}
      />
    </label>
  );
};

export default Input;

import React from 'react';
import Input from './Input';

export const Button: React.FC<{children?: React.ReactNode}> = ({children}) => {
  return (
    <button style={{padding:12,borderRadius:6}}>{children}</button>
  );
};

export { Input };
export default Button;

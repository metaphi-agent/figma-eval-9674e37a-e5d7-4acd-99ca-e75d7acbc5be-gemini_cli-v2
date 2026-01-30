import React from 'react';

interface IconProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  name: string; // Filename without extension
}

export const Icon: React.FC<IconProps> = ({ name, className = "w-6 h-6", alt = "", ...props }) => {
  return (
    <img 
      src={`./assets/icons/${name}.svg`} 
      alt={alt} 
      className={className} 
      {...props} 
    />
  );
};

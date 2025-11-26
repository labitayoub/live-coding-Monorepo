import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  title?: string;
  footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, title, footer }) => {
  const cardStyles = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '20px',
    backgroundColor: 'white',
    marginBottom: '20px',
  };

  const titleStyles = {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '15px',
    color: '#333',
  };

  const footerStyles = {
    marginTop: '15px',
    paddingTop: '15px',
    borderTop: '1px solid #eee',
  };

  return (
    <div style={cardStyles}>
      {title && <div style={titleStyles}>{title}</div>}
      <div>{children}</div>
      {footer && <div style={footerStyles}>{footer}</div>}
    </div>
  );
};

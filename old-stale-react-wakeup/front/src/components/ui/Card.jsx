import React from 'react';

export function Card({ children, className = '', title, actions, ...rest }) {
  return (
    <div className={`bg-white rounded-lg shadow ${className}`} {...rest}>
      {(title || actions) && (
        <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
          {title && <h3 className="text-lg font-semibold text-gray-800">{title}</h3>}
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className="p-4">{children}</div>
    </div>
  );
}

export function CardSmall({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow p-3 ${className}`}>
      {children}
    </div>
  );
}

export default Card;

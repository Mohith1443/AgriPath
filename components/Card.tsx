import React from 'react';

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, subtitle, children, className = '', action }) => {
  return (
    <div className={`bg-white rounded-lg border border-brand-100 shadow-sm ${className}`}>
      {(title || subtitle) && (
        <div className="px-6 py-5 border-b border-brand-50 flex justify-between items-start">
          <div>
            {title && <h3 className="text-lg font-semibold text-brand-900">{title}</h3>}
            {subtitle && <p className="text-sm text-brand-500 mt-1">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default Card;
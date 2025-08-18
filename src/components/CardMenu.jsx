import React from 'react';
import Icon from './Icon.jsx';

const CardMenu = ({ onAction }) => {
  const handleAction = (action) => {
    onAction(action);
  };

  return (
    <ul className="absolute top-12 right-5 bg-surface-default rounded-small shadow-lg list-none p-2 w-36 z-10 animate-fade-in-down">
      {[
        { icon: 'edit', label: 'Edit', action: 'edit' },
        { icon: 'share', label: 'Share', action: 'share' },
        { icon: 'delete', label: 'Delete', action: 'delete' },
      ].map(item => (
        <li key={item.label}>
          <button
            onClick={() => handleAction(item.action)}
            className="flex items-center w-full px-3 py-2 text-text-primary text-body no-underline rounded-md transition-colors duration-200 hover:bg-gray-100 text-left"
          >
            <Icon name={item.icon} className="mr-2.5 text-text-secondary text-lg" />
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default CardMenu;

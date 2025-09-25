
import React from 'react';

interface NoAccountProps {
  handleToggle: () => void;
  text: string;
  linkText: string;
}

function NoAccount({ handleToggle, text, linkText }: NoAccountProps) {
  return (
    <div>
      <div>
        {text}{' '}
        <span className="text-indigo-500 cursor-pointer" onClick={handleToggle}>
          {linkText}
        </span>
      </div>
    </div>
  );
}

export default NoAccount;


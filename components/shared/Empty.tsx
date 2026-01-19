import React from 'react';

export const Empty: React.FC<{ message?: string }> = ({ message = 'No data available' }) => {
  return (
    <div className="flex items-center justify-center p-8 text-center">
      <p className="text-muted-foreground">{message}</p>
    </div>
  );
};

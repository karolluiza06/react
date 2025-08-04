import React from 'react';

interface ListItemProps {
  subject: {
    name: string;
    professor?: string;
  };
}

const ListItem: React.FC<ListItemProps> = ({ subject }) => {
  return (
    <div className="p-4">
      <div className="flex justify-between items-start">
        {/* Nome da matéria e professor */}
        <div>
          <h3 className="font-semibold text-lg text-gray-800">{subject.name}</h3>
          {subject.professor && (
            <p className="text-sm text-gray-600 mt-1">Professor: {subject.professor}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListItem;
import React from 'react';

interface Subject {
  name: string;
  professor?: string;
}

interface ListItemProps {
  subject: Subject;
}

const ListItem: React.FC<ListItemProps> = ({ subject }) => {
  return (
    <div className="p-4">
      <h3 className="font-semibold text-gray-800">{subject.name}</h3>
      {subject.professor && (
        <p className="text-sm text-gray-500 mt-1">Prof. {subject.professor}</p>
      )}
    </div>
  );
};

const ListContainer: React.FC = () => {
  const subjects: Subject[] = [
    { name: 'Inglês', professor: 'Carlos Silva' },
    { name: 'Engenharia', professor: 'Ana Paula' },
    { name: 'Programação', professor: 'Roberto Nóbrega' },
  ];

  return (
    <div className="p-4 max-w-4xl mx-auto">
      
      {/* Lista de matérias */}
      <div className="space-y-3">
        {subjects.map((subject, index) => (
          <div 
            key={`${subject.name}-${index}`} 
            className="bg-white rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <ListItem subject={subject} />
          </div>
        ))}
      </div>
      
      {/* Rodapé */}
      <div className="mt-6 text-sm text-gray-600">
        Total: {subjects.length} matérias
      </div>
    </div>
  );
};

export default ListContainer;
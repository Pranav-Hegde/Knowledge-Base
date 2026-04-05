import React from 'react';
import { MoreVertical } from 'lucide-react';

interface KnowledgeBaseCardProps {
  title: string;
  description: string;
  createdOn: string;
}

const KnowledgeBaseCard: React.FC<KnowledgeBaseCardProps> = ({ title, description, createdOn }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow cursor-default flex flex-col h-full ring-1 ring-black/5">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-slate-900 group-hover:text-primary transition-colors">{title}</h3>
        <button className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-50 transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
      
      <p className="text-sm text-slate-500 leading-relaxed flex-grow">
        {description}
      </p>
      
      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] font-medium text-slate-400">Created On: <span className="text-slate-600">{createdOn}</span></span>
      </div>
    </div>
  );
};

export default KnowledgeBaseCard;

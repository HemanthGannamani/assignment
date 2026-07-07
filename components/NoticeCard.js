import { useState } from 'react';

export default function NoticeCard({ notice, onEdit, onDelete }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const formattedDate = new Date(notice.publishDate).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      {notice.image && (
        <img 
          src={notice.image} 
          alt={notice.title} 
          className="w-full h-48 object-cover"
        />
      )}
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div className="flex space-x-2">
            <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
              {notice.category}
            </span>
            {notice.priority === 'Urgent' && (
              <span className="px-2 py-1 text-xs font-bold bg-red-100 text-red-700 rounded-full border border-red-200">
                Urgent
              </span>
            )}
          </div>
          <span className="text-xs text-gray-500 font-medium">{formattedDate}</span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2">{notice.title}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow whitespace-pre-wrap line-clamp-3">
          {notice.body}
        </p>
        
        <div className="flex justify-end space-x-2 pt-4 border-t border-gray-100 mt-auto">
          {showConfirm ? (
            <div className="flex items-center space-x-2 w-full justify-between">
              <span className="text-sm text-red-600 font-medium">Delete this?</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={() => onDelete(notice.id)}
                  className="px-3 py-1 text-xs font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={() => onEdit(notice)}
                className="px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => setShowConfirm(true)}
                className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

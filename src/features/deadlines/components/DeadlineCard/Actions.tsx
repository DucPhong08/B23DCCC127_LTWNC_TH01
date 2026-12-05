import React from 'react';
import type { DeadlineStatusUpdate } from '../../types';
import { useDeadlineCardContext } from './context';
import { Check, RotateCcw, Trash2 } from 'lucide-react';

export interface ActionsProps {
  onStatusChange: (payload: DeadlineStatusUpdate) => void;
  onDelete: (id: string) => void;
}

export const Actions: React.FC<ActionsProps> = ({ onStatusChange, onDelete }) => {
  const { item } = useDeadlineCardContext();

  return (
    <div className="card-actions">
      <button
        type="button"
        className={`btn-toggle ${item.isCompleted ? 'btn-toggle-reopen' : 'btn-toggle-complete'}`}
        onClick={() => onStatusChange({ id: item.id, isCompleted: !item.isCompleted })}
        aria-label={item.isCompleted ? 'Đánh dấu chưa hoàn thành' : 'Đánh dấu hoàn thành'}
        title={item.isCompleted ? 'Đánh dấu chưa hoàn thành' : 'Đánh dấu hoàn thành'}
      >
        {item.isCompleted ? (
          <>
            <RotateCcw size={15} />
            <span>Làm lại</span>
          </>
        ) : (
          <>
            <Check size={15} />
            <span>Hoàn thành</span>
          </>
        )}
      </button>

      <button
        type="button"
        className="btn-delete"
        onClick={() => onDelete(item.id)}
        aria-label={`Xoá bài tập ${item.title}`}
        title="Xoá bài tập này"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
};

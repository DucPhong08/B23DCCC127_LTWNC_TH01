import React, { useState } from 'react';
import { useAppDispatch } from '../../../app/hooks';
import { addDeadline } from '../deadlinesSlice';
import { parseLocalDate } from '../../../utils/dateUtils';
import {
  isPriority,
  type CreateDeadlineDto,
  type DeadlineFormPatch
} from '../types';
import { PlusCircle, Calendar, Tag, AlertCircle, BookOpen } from 'lucide-react';

const INITIAL_DRAFT: CreateDeadlineDto = {
  course: '',
  title: '',
  dueDate: '',
  priority: 'medium'
};

export const DeadlineForm: React.FC = () => {
  const dispatch = useAppDispatch();

  const [draft, setDraft] = useState<CreateDeadlineDto>(INITIAL_DRAFT);
  const [error, setError] = useState<string | null>(null);

  const updateDraft = (patch: DeadlineFormPatch) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    if (error) setError(null);
  };

  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const rawValue: unknown = e.target.value;
    if (isPriority(rawValue)) {
      updateDraft({ priority: rawValue });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedCourse = draft.course.trim();
    const trimmedTitle = draft.title.trim();

    if (!trimmedCourse || !trimmedTitle || !draft.dueDate) {
      setError('Vui lòng nhập đầy đủ môn học, tên bài tập và hạn nộp!');
      return;
    }

    const parsedDate = parseLocalDate(draft.dueDate);
    if (!parsedDate) {
      setError('Hạn nộp không hợp lệ (định dạng chuẩn YYYY-MM-DD)!');
      return;
    }

    dispatch(
      addDeadline({
        course: trimmedCourse,
        title: trimmedTitle,
        dueDate: draft.dueDate,
        priority: draft.priority
      })
    );

    setDraft(INITIAL_DRAFT);
    setError(null);
  };

  return (
    <form className="deadline-form-card" onSubmit={handleSubmit}>
      <div className="form-header">
        <PlusCircle size={20} />
        <h2>Thêm bài tập mới</h2>
      </div>

      {error && (
        <div className="form-error-banner" role="alert">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="course-input">
            <BookOpen size={15} />
            Môn học
          </label>
          <input
            id="course-input"
            type="text"
            maxLength={100}
            placeholder="VD: Lập trình Web nâng cao"
            value={draft.course}
            onChange={(e) => updateDraft({ course: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label htmlFor="title-input">
            <Tag size={15} />
            Tên bài tập
          </label>
          <input
            id="title-input"
            type="text"
            maxLength={160}
            placeholder="VD: Bài thực hành 01"
            value={draft.title}
            onChange={(e) => updateDraft({ title: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label htmlFor="due-date-input">
            <Calendar size={15} />
            Hạn nộp
          </label>
          <input
            id="due-date-input"
            type="date"
            value={draft.dueDate}
            onChange={(e) => updateDraft({ dueDate: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority-select">
            <AlertCircle size={15} />
            Độ ưu tiên
          </label>
          <select
            id="priority-select"
            value={draft.priority}
            onChange={handlePriorityChange}
          >
            <option value="low">Thấp (Xanh)</option>
            <option value="medium">Trung bình (Vàng)</option>
            <option value="high">Khẩn cấp (Đỏ)</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">
          <PlusCircle size={16} />
          <span>Thêm Deadline</span>
        </button>
      </div>
    </form>
  );
};

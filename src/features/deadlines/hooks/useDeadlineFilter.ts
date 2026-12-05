// [Buổi 2]: Custom Hook Nâng Cao (Quản lý bộ lọc bền vững, đồng bộ mốc ngày & thống kê)
import { useEffect, useMemo, useState } from 'react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { isOverdue, parseLocalDate } from '../../../utils/dateUtils';
import { isFilterStatus, type Deadline, type FilterResult, type FilterStatus } from '../types';

export interface FilterCounts {
  all: number;
  active: number;
  overdue: number;
  completed: number;
}

export interface DeadlineFilterState extends FilterResult<Deadline> {
  filter: FilterStatus;
  setFilter: (next: FilterStatus) => void;
  counts: FilterCounts;
}

const FILTER_STORAGE_KEY = 'ltwnc_th01_active_filter';

export function useDeadlineFilter(items: readonly Deadline[]): DeadlineFilterState {
  const [filter, setFilter] = useLocalStorage<FilterStatus>(
    FILTER_STORAGE_KEY,
    'ALL',
    isFilterStatus
  );

  // Tự động cập nhật mốc ngày mỗi 60 giây để trạng thái quá hạn luôn chính xác khi qua nửa đêm
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const counts: FilterCounts = useMemo(() => {
    let active = 0;
    let overdue = 0;
    let completed = 0;

    for (const item of items) {
      if (item.isCompleted) {
        completed++;
      } else {
        active++;
        if (isOverdue(item.dueDate, false, now)) {
          overdue++;
        }
      }
    }

    return {
      all: items.length,
      active,
      overdue,
      completed
    };
  }, [items, now]);

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => {
      if (a.isCompleted !== b.isCompleted) {
        return a.isCompleted ? 1 : -1;
      }
      const timeA = parseLocalDate(a.dueDate)?.getTime() ?? Number.MAX_SAFE_INTEGER;
      const timeB = parseLocalDate(b.dueDate)?.getTime() ?? Number.MAX_SAFE_INTEGER;
      return timeA - timeB;
    });
  }, [items]);

  const filteredItems = useMemo(() => {
    switch (filter) {
      case 'ACTIVE':
        return sortedItems.filter((item) => !item.isCompleted);
      case 'OVERDUE':
        return sortedItems.filter((item) => !item.isCompleted && isOverdue(item.dueDate, false, now));
      case 'COMPLETED':
        return sortedItems.filter((item) => item.isCompleted);
      case 'ALL':
      default:
        return sortedItems;
    }
  }, [sortedItems, filter, now]);

  return {
    filter,
    setFilter,
    items: filteredItems,
    total: items.length,
    filteredCount: filteredItems.length,
    counts
  };
}

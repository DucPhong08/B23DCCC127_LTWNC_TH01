export interface DueCalculationResult {
  text: string;
  isOverdue: boolean;
  daysDiff: number;
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

/**
 * Phân tích chuỗi YYYY-MM-DD theo múi giờ địa phương (tránh lỗi lệch múi giờ UTC của new Date("YYYY-MM-DD"))
 * và kiểm tra tính hợp lệ thực tế của ngày/tháng/năm.
 */
export function parseLocalDate(dateStr: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day, 0, 0, 0, 0);

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
}

/** Định dạng Date thành YYYY-MM-DD theo giờ địa phương. */
export function toLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateDueStatus(
  dueDateStr: string,
  isCompleted: boolean,
  referenceDate: Date = new Date()
): DueCalculationResult {
  if (isCompleted) {
    return {
      text: 'Đã hoàn thành',
      isOverdue: false,
      daysDiff: 0
    };
  }

  const targetDate = parseLocalDate(dueDateStr);
  if (!targetDate) {
    return {
      text: 'Ngày không hợp lệ',
      isOverdue: false,
      daysDiff: 0
    };
  }

  const today = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
    0,
    0,
    0,
    0
  );

  const daysDiff = Math.round((targetDate.getTime() - today.getTime()) / MS_PER_DAY);

  if (daysDiff < 0) {
    return {
      text: `Quá hạn ${Math.abs(daysDiff)} ngày`,
      isOverdue: true,
      daysDiff
    };
  }

  if (daysDiff === 0) {
    return {
      text: 'Còn 0 ngày (Hôm nay)',
      isOverdue: false,
      daysDiff: 0
    };
  }

  return {
    text: `Còn ${daysDiff} ngày`,
    isOverdue: false,
    daysDiff
  };
}

export function isOverdue(
  dueDateStr: string,
  isCompleted: boolean,
  referenceDate?: Date
): boolean {
  return calculateDueStatus(dueDateStr, isCompleted, referenceDate).isOverdue;
}

export function formatDisplayDate(dateStr: string): string {
  const date = parseLocalDate(dateStr);
  if (!date) return dateStr;
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

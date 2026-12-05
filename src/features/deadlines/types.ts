// [Buổi 1]: TypeScript Nâng Cao (Generics, Utility Types, Type Guards)
import { parseLocalDate } from '../../utils/dateUtils';

export const PRIORITIES = ['low', 'medium', 'high'] as const;
export type Priority = (typeof PRIORITIES)[number];

export const FILTER_STATUSES = ['ALL', 'ACTIVE', 'OVERDUE', 'COMPLETED'] as const;
export type FilterStatus = (typeof FILTER_STATUSES)[number];

export interface Deadline {
  id: string;
  course: string;
  title: string;
  dueDate: string;
  priority: Priority;
  isCompleted: boolean;
  createdAt: string;
}

// 1. Generic Types & Discriminated Union cho kết quả API
export interface ApiResponse<T> {
  ok: true;
  data: T;
  status: number;
  message: string;
  timestamp: string;
}

export interface ApiErrorResponse {
  ok: false;
  error: string;
  status: number;
  timestamp: string;
}

export type ApiResult<T> = ApiResponse<T> | ApiErrorResponse;

export interface FilterResult<T> {
  items: T[];
  total: number;
  filteredCount: number;
}

/** Generic helper đóng gói phản hồi thành công cho Mock API */
export function createSuccessResponse<T>(data: T, message: string): ApiResponse<T> {
  return {
    ok: true,
    data,
    status: 200,
    message,
    timestamp: new Date().toISOString()
  };
}

// 2. Utility Types (Omit, Pick, Partial, Readonly, Record) — đều được sử dụng trực tiếp trong ứng dụng
export type CreateDeadlineDto = Omit<Deadline, 'id' | 'createdAt' | 'isCompleted'>;

export type DeadlineStatusUpdate = Pick<Deadline, 'id' | 'isCompleted'>;

export type DeadlineFormPatch = Partial<CreateDeadlineDto>;

export type PriorityDisplayMap = Readonly<Record<Priority, { label: string; color: string }>>;

export const PRIORITY_CONFIG: PriorityDisplayMap = {
  low: { label: 'Thấp', color: '#16a34a' },
  medium: { label: 'Trung bình', color: '#d97706' },
  high: { label: 'Khẩn cấp', color: '#dc2626' }
};

// 3. Type Guards (Type Predicates `x is Type` kiểm tra kiểu lúc runtime)
export function isPriority(value: unknown): value is Priority {
  return typeof value === 'string' && (PRIORITIES as readonly string[]).includes(value);
}

export function isFilterStatus(value: unknown): value is FilterStatus {
  return typeof value === 'string' && (FILTER_STATUSES as readonly string[]).includes(value);
}

export function isDeadline(item: unknown): item is Deadline {
  if (typeof item !== 'object' || item === null) return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    candidate.id.trim().length > 0 &&
    typeof candidate.course === 'string' &&
    candidate.course.trim().length > 0 &&
    typeof candidate.title === 'string' &&
    candidate.title.trim().length > 0 &&
    typeof candidate.dueDate === 'string' &&
    parseLocalDate(candidate.dueDate) !== null &&
    isPriority(candidate.priority) &&
    typeof candidate.isCompleted === 'boolean' &&
    typeof candidate.createdAt === 'string'
  );
}

export function isApiSuccess<T>(result: ApiResult<T>): result is ApiResponse<T> {
  return result.ok;
}

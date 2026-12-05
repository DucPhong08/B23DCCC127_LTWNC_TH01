// [Buổi 3]: Redux Toolkit createAsyncThunk (Mock API) + Runtime Type Guards
import { createAsyncThunk } from '@reduxjs/toolkit';
import { toLocalDateString } from '../../utils/dateUtils';
import {
  createSuccessResponse,
  isApiSuccess,
  isDeadline,
  type ApiResponse,
  type ApiResult,
  type Deadline
} from './types';

function createInitialMockData(): unknown[] {
  const now = new Date();
  const inTwoDays = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2);
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const inFiveDays = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 5);
  const createdAt = now.toISOString();

  return [
    {
      id: 'dl-1',
      course: 'Lập trình Web nâng cao',
      title: 'Bài thực hành 01 - TypeScript & Redux Toolkit',
      dueDate: toLocalDateString(inTwoDays),
      priority: 'high',
      isCompleted: false,
      createdAt
    },
    {
      id: 'dl-2',
      course: 'Kiến trúc phần mềm',
      title: 'Thiết kế sơ đồ Sequence & Class Diagram',
      dueDate: toLocalDateString(yesterday),
      priority: 'medium',
      isCompleted: false,
      createdAt
    },
    {
      id: 'dl-3',
      course: 'Cơ sở dữ liệu nâng cao',
      title: 'Tối ưu hóa chỉ mục Index & Query Execution Plan',
      dueDate: toLocalDateString(inFiveDays),
      priority: 'low',
      isCompleted: true,
      createdAt
    }
  ];
}

export interface FetchDeadlinesOptions {
  shouldFail?: boolean;
  force?: boolean;
}

async function fetchDeadlinesFromMockApi(shouldFail = false): Promise<ApiResult<unknown[]>> {
  await new Promise((resolve) => setTimeout(resolve, 700));

  if (shouldFail) {
    return {
      ok: false,
      error: 'Không thể kết nối đến máy chủ Mock API. Vui lòng thử lại.',
      status: 503,
      timestamp: new Date().toISOString()
    };
  }

  return createSuccessResponse(
    createInitialMockData(),
    'Lấy danh sách bài tập mẫu thành công'
  );
}

export const fetchInitialDeadlines = createAsyncThunk<
  ApiResponse<Deadline[]>,
  FetchDeadlinesOptions | undefined,
  {
    rejectValue: string;
    state: { deadlines: { status: 'idle' | 'loading' | 'succeeded' | 'failed' } };
  }
>(
  'deadlines/fetchInitialDeadlines',
  async (options, { rejectWithValue }) => {
    const result = await fetchDeadlinesFromMockApi(Boolean(options?.shouldFail));

    if (!isApiSuccess(result)) {
      return rejectWithValue(result.error);
    }

    const validatedItems = result.data.filter(isDeadline);
    return createSuccessResponse(validatedItems, result.message);
  },
  {
    condition: (options, { getState }) => {
      if (options?.force) return true;
      return getState().deadlines.status === 'idle';
    }
  }
);

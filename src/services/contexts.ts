/**
 * Master Context API Service
 * Handles all API calls related to master contexts (goals, constraints, preferences, focus)
 */

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8080';

export type ContextType = 'goal' | 'constraint' | 'preference' | 'focus';

export interface MasterContext {
  id: string;
  context_type: ContextType;
  content: string;
  priority: number;
  active: boolean;
  metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  };
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

export interface ListContextsParams {
  context_type?: ContextType;
  active?: boolean;
  page?: number;
  limit?: number;
}

/**
 * Fetch list of master contexts
 */
export async function listContexts(params?: ListContextsParams): Promise<ApiResponse<MasterContext[]>> {
  const queryParams = new URLSearchParams();

  if (params?.context_type) queryParams.append('context_type', params.context_type);
  if (params?.active !== undefined) queryParams.append('active', String(params.active));
  if (params?.page) queryParams.append('page', String(params.page));
  if (params?.limit) queryParams.append('limit', String(params.limit));

  const url = `${API_BASE_URL}/api/v1/contexts${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;

  const response = await fetch(url);
  return await response.json();
}

/**
 * Get a specific master context by ID
 */
export async function getContext(id: string): Promise<ApiResponse<MasterContext>> {
  const response = await fetch(`${API_BASE_URL}/api/v1/contexts/${id}`);
  return await response.json();
}

/**
 * Get system health status
 */
export async function getHealth(): Promise<ApiResponse<{ service: string; version: string }>> {
  const response = await fetch(`${API_BASE_URL}/health`);
  return await response.json();
}

/**
 * Get contexts statistics for dashboard
 */
export async function getContextsStats() {
  try {
    const [goalsRes, constraintsRes, preferencesRes, focusRes] = await Promise.all([
      listContexts({ context_type: 'goal', active: true }),
      listContexts({ context_type: 'constraint', active: true }),
      listContexts({ context_type: 'preference', active: true }),
      listContexts({ context_type: 'focus', active: true }),
    ]);

    return {
      goals: goalsRes.success ? goalsRes.data.length : 0,
      constraints: constraintsRes.success ? constraintsRes.data.length : 0,
      preferences: preferencesRes.success ? preferencesRes.data.length : 0,
      focus: focusRes.success ? focusRes.data.length : 0,
      total: (goalsRes.data?.length || 0) + (constraintsRes.data?.length || 0) +
             (preferencesRes.data?.length || 0) + (focusRes.data?.length || 0),
    };
  } catch (error) {
    console.error('Failed to fetch context stats:', error);
    return {
      goals: 0,
      constraints: 0,
      preferences: 0,
      focus: 0,
      total: 0,
    };
  }
}

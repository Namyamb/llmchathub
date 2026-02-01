export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  status: number;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

export interface StreamingChunk {
  text: string;
  done?: boolean;
  error?: string;
}

// TypeScript types matching FastAPI Pydantic models

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatRequest {
  message: string;
  session_id?: string;
}

export interface ChatResponse {
  response: string;
  session_id: string;
  message_id: string;
  timestamp: string;
}

export interface SessionInfo {
  session_id: string;
  created_at: string;
  last_activity: string;
  message_count: number;
}

export interface HealthResponse {
  status: string;
  timestamp: string;
  version: string;
  environment: {
    host: string;
    port: number;
    reload: boolean;
    debug: boolean;
    log_level: string;
    active_sessions?: number;
    total_messages?: number;
  };
}

export interface ErrorResponse {
  error: string;
  message: string;
  timestamp: string;
  status_code?: number;
}

export interface RateLimitResponse extends ErrorResponse {
  limit: string;
  retry_after: number;
}

export interface Movie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  poster_path: string | null;
  backdrop_path: string | null;
  genre_ids?: number[];
  genres?: Genre[];
  runtime?: number;
  tagline?: string;
  popularity?: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface WatchProvider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
}

export interface WatchProvidersResponse {
  movie_id: number;
  region: string;
  results: {
    link?: string;
    flatrate?: WatchProvider[];
    rent?: WatchProvider[];
    buy?: WatchProvider[];
  };
}

export interface MovieListResponse {
  results: Movie[];
  page: number;
  total_pages: number;
  total_results: number;
}

export interface APIError extends Error {
  status?: number;
  response?: ErrorResponse;
}

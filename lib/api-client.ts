import axios, { AxiosInstance, AxiosError } from 'axios';
import type {
  ChatRequest,
  ChatResponse,
  ChatMessage,
  SessionInfo,
  HealthResponse,
  ErrorResponse,
  Movie,
  MovieListResponse,
  WatchProvidersResponse,
  APIError,
} from '@/types/api';

class MovieManiaAPI {
  private client: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || 'https://movie-mania-agent.onrender.com';
    
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 120000, // 120 seconds (2 minutes) for Render cold starts
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ErrorResponse>) => {
        const apiError: APIError = new Error(
          error.response?.data?.message || error.message || 'An error occurred'
        );
        apiError.status = error.response?.status;
        apiError.response = error.response?.data;
        return Promise.reject(apiError);
      }
    );
  }

  // Health Check
  async healthCheck(): Promise<HealthResponse> {
    const { data } = await this.client.get<HealthResponse>('/health');
    return data;
  }

  // Chat Endpoints
  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    const { data } = await this.client.post<ChatResponse>('/chat', request);
    return data;
  }

  async getSessions(): Promise<SessionInfo[]> {
    const { data } = await this.client.get<SessionInfo[]>('/sessions');
    return data;
  }

  async getSessionMessages(sessionId: string): Promise<ChatMessage[]> {
    const { data } = await this.client.get<ChatMessage[]>(
      `/sessions/${sessionId}/messages`
    );
    return data;
  }

  async deleteSession(sessionId: string): Promise<{ message: string }> {
    const { data } = await this.client.delete(`/sessions/${sessionId}`);
    return data;
  }

  async resetSession(sessionId: string): Promise<{ message: string }> {
    const { data } = await this.client.post(`/sessions/${sessionId}/reset`);
    return data;
  }

  async clearAllSessions(): Promise<{ message: string }> {
    const { data } = await this.client.delete('/sessions');
    return data;
  }

  // Movie Endpoints
  async searchMovies(query: string): Promise<any> {
    const { data } = await this.client.get(`/movies/search/${encodeURIComponent(query)}`);
    return data;
  }

  async getPopularMovies(): Promise<any> {
    const { data } = await this.client.get('/movies/popular');
    return data;
  }

  async getTopRatedMovies(): Promise<any> {
    const { data } = await this.client.get('/movies/top-rated');
    return data;
  }

  async getNowPlayingMovies(): Promise<any> {
    const { data } = await this.client.get('/movies/now-playing');
    return data;
  }

  async getUpcomingMovies(): Promise<any> {
    const { data } = await this.client.get('/movies/upcoming');
    return data;
  }

  async getMovieDetails(movieId: number): Promise<any> {
    const { data } = await this.client.get(`/movies/${movieId}/details`);
    return data;
  }

  async getWatchProviders(movieId: number, region: string = 'US'): Promise<any> {
    const { data } = await this.client.get(
      `/movies/${movieId}/watch-providers`,
      { params: { region } }
    );
    return data;
  }

  async getMovieRecommendations(movieId: number): Promise<any> {
    const { data } = await this.client.get(`/movies/${movieId}/recommendations`);
    return data;
  }

  async getTrendingMovies(timeWindow: 'day' | 'week' = 'day'): Promise<any> {
    const { data } = await this.client.get(`/movies/trending/${timeWindow}`);
    return data;
  }

  async discoverMovies(genreId?: number, sortBy: string = 'popularity.desc'): Promise<any> {
    const { data } = await this.client.get('/movies/discover', {
      params: { genre_id: genreId, sort_by: sortBy },
    });
    return data;
  }

  async getConfig(): Promise<any> {
    const { data } = await this.client.get('/config');
    return data;
  }

  async getRateLimits(): Promise<any> {
    const { data } = await this.client.get('/rate-limits');
    return data;
  }
}

// Singleton instance
const apiClient = new MovieManiaAPI();
export default apiClient;

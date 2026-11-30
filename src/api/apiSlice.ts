import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Article, PaginatedArticlesResponse } from './types';

/**
 * RTK Query API Slice for Spaceflight News API (Domain: Space & Science)
 * Base URL: https://api.spaceflightnewsapi.net/v4/
 */
export const spaceflightApi = createApi({
  reducerPath: 'spaceflightApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.spaceflightnewsapi.net/v4/',
  }),
  tagTypes: ['Articles', 'ArticleDetail'],
  endpoints: builder => ({
    getArticles: builder.query<PaginatedArticlesResponse, { limit?: number; offset?: number }>({
      query: ({ limit = 20, offset = 0 } = {}) => `articles/?limit=${limit}&offset=${offset}`,
      providesTags: (result) =>
        result
          ? [
              ...result.results.map(({ id }) => ({ type: 'Articles' as const, id })),
              { type: 'Articles', id: 'LIST' },
            ]
          : [{ type: 'Articles', id: 'LIST' }],
    }),

    getArticleById: builder.query<Article, number | string>({
      query: id => `articles/${id}/`,
      providesTags: (_result, _error, id) => [{ type: 'ArticleDetail', id }],
    }),
  }),
});

export const { useGetArticlesQuery, useGetArticleByIdQuery, useLazyGetArticleByIdQuery } = spaceflightApi;

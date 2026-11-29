import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { AuthUser, LoginResponse } from './types';

export interface LoginCredentials {
  username: string;
  password: string;
  expiresInMins?: number;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
}

/**
 * RTK Query API for DummyJSON Authentication
 * Endpoint: https://dummyjson.com/
 */
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com/',
  }),
  endpoints: builder => ({
    login: builder.mutation<LoginResponse, LoginCredentials>({
      query: credentials => ({
        url: 'auth/login',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: credentials,
      }),
    }),

    register: builder.mutation<AuthUser, RegisterPayload>({
      query: payload => ({
        url: 'users/add',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;

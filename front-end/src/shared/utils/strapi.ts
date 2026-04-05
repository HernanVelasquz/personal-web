const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337/api';

export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiData<T> {
  id: number;
  documentId: string;
  attributes: T;
}

/**
 * Generic fetcher for Strapi REST API
 */
export async function fetchStrapi<T>(
  path: string,
  urlParamsObject: Record<string, string | number | boolean | object> = {},
  options: RequestInit = {}
): Promise<T> {
  try {
    const mergedOptions = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };

    // To simplify, we'll just append simple query params if provided
    // For complex populates, we'd use a library like 'qs', but let's keep it simple
    const queryString = Object.entries(urlParamsObject)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(JSON.stringify(value))}`)
      .join('&');

    const requestUrl = `${STRAPI_URL}/${path}${queryString ? `?${queryString}` : ''}`;

    const response = await fetch(requestUrl, mergedOptions);

    console.log(response);

    if (!response.ok) {
      console.error(`Strapi error: ${response.statusText}`);
      throw new Error(`Error fetching from Strapi: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch Strapi error:', error);
    throw error;
  }
}

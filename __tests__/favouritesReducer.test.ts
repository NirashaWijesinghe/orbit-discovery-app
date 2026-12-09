import favouritesReducer, {
  toggleFavourite,
  removeFavourite,
  clearAllFavourites,
} from '../src/features/favourites/favouritesSlice';
import { Article } from '../src/api/types';

describe('Favourites Redux Slice & State Management', () => {
  const mockArticle1: Article = {
    id: 101,
    title: 'James Webb Space Telescope discovers ancient galaxy',
    url: 'https://example.com/jwst',
    image_url: 'https://example.com/jwst.jpg',
    news_site: 'NASA',
    summary: 'A groundbreaking discovery by JWST.',
    published_at: '2026-11-20T10:00:00Z',
    updated_at: '2026-11-20T12:00:00Z',
    featured: true,
    authors: [{ name: 'Dr. Jane Space', socials: null }],
    launches: [],
    events: [],
  };

  const mockArticle2: Article = {
    id: 102,
    title: 'Artemis lunar mission crew announced',
    url: 'https://example.com/artemis',
    image_url: 'https://example.com/artemis.jpg',
    news_site: 'SpaceNews',
    summary: 'Astronauts prepare for Moon landing.',
    published_at: '2026-11-21T08:00:00Z',
    updated_at: '2026-11-21T08:30:00Z',
    featured: false,
    authors: [],
    launches: [],
    events: [],
  };

  it('should initialize with an empty list', () => {
    const state = favouritesReducer(undefined, { type: 'unknown' });
    expect(state.items).toEqual([]);
    expect(state.isLoading).toBe(false);
  });

  it('should add article to favourites on toggleFavourite when absent', () => {
    const initialState = { items: [], isLoading: false };
    const nextState = favouritesReducer(initialState, toggleFavourite(mockArticle1));
    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].id).toBe(101);
  });

  it('should remove article from favourites on toggleFavourite when already present', () => {
    const initialState = { items: [mockArticle1], isLoading: false };
    const nextState = favouritesReducer(initialState, toggleFavourite(mockArticle1));
    expect(nextState.items).toHaveLength(0);
  });

  it('should remove specific article by id with removeFavourite', () => {
    const initialState = { items: [mockArticle1, mockArticle2], isLoading: false };
    const nextState = favouritesReducer(initialState, removeFavourite(101));
    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].id).toBe(102);
  });

  it('should clear all favourites with clearAllFavourites', () => {
    const initialState = { items: [mockArticle1, mockArticle2], isLoading: false };
    const nextState = favouritesReducer(initialState, clearAllFavourites());
    expect(nextState.items).toEqual([]);
  });
});

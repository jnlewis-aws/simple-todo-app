export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

export type FilterType = 'all' | 'active' | 'completed';

export type SortType = 'createdAt' | 'updatedAt' | 'title';

export interface AppState {
  todos: Todo[];
  filter: FilterType;
  sort: SortType;
}

export interface Filterable {
  category: string;
  timeframe: string;
}

export function filterTasks<T extends Filterable>(
  tasks: T[],
  selectedCategory: string | 'ALL',
  selectedTimeframe: string | 'ALL',
): T[] {
  return tasks.filter(task => {
    const categoryMatch = selectedCategory === 'ALL' || task.category === selectedCategory;
    const timeframeMatch = selectedTimeframe === 'ALL' || task.timeframe === selectedTimeframe;
    return categoryMatch && timeframeMatch;
  });
}

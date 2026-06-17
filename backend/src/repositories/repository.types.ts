export interface Repository<TState> {
  read(): Promise<TState>;
  write(state: TState): Promise<void>;
  update<T>(mutator: (state: TState) => T | Promise<T>): Promise<T>;
}

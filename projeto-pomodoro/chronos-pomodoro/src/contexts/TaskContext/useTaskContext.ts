import { useReducer, useState } from 'react';

import { initialTaskState } from './initialTaskState';
import { TaskContext } from './TaskContext';

type TaskContextProviderProps = {
  children: React.ReactNode;
};

export function TaskContextProvider({
  children,
}: TaskContextProviderProps) {
  const [state, setState] = useState(initialTaskState);

  const [numero, dispatch] = useReducer(
    (state: number, action: string) => {
      console.log(
        'Estado atual:',
        state,
        'Ação disparada:',
        action,
      );

      switch (action) {
        case 'INCREMENT':
          return state + 1;

        case 'DECREMENT':
          return state - 1;

        case 'INITIAL_STATE':
          return 0;

        default:
          return state;
      }
    },
    0,
  );

  // useEffect(() => {
  //   console.log('ESTADO ATUALIZADO:', state);
  // }, [state]);

  return (
    <TaskContext.Provider value={{ state, setState }}>
      <h1>O número é: {numero}</h1>

      <button onClick={() => dispatch('INCREMENT')}>
        Incrementar
      </button>

      <button onClick={() => dispatch('DECREMENT')}>
        Decrementar
      </button>

      <button onClick={() => dispatch('INITIAL_STATE')}>
        ZERAR
      </button>
    </TaskContext.Provider>
  );
}
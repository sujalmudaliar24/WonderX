import React, {createContext, useContext, useReducer, useCallback} from 'react';

const UserContext = createContext(null);

const initialState = {
  users: [],
  filteredUsers: [],
  loading: false,
  error: null,
  searchQuery: '',
  selectedUser: null,
};

const ActionTypes = {
  FETCH_START: 'FETCH_START',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  FETCH_ERROR: 'FETCH_ERROR',
  SET_SEARCH: 'SET_SEARCH',
  SET_SELECTED_USER: 'SET_SELECTED_USER',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

function userReducer(state, action) {
  switch (action.type) {
    case ActionTypes.FETCH_START:
      return {...state, loading: true, error: null};

    case ActionTypes.FETCH_SUCCESS:
      return {
        ...state,
        loading: false,
        users: action.payload,
        filteredUsers: action.payload,
        error: null,
      };

    case ActionTypes.FETCH_ERROR:
      return {...state, loading: false, error: action.payload};

    case ActionTypes.SET_SEARCH: {
      const query = action.payload.toLowerCase().trim();
      const filtered = query
        ? state.users.filter(user =>
            user.name.toLowerCase().includes(query),
          )
        : state.users;
      return {
        ...state,
        searchQuery: action.payload,
        filteredUsers: filtered,
      };
    }

    case ActionTypes.SET_SELECTED_USER:
      return {...state, selectedUser: action.payload};

    case ActionTypes.CLEAR_ERROR:
      return {...state, error: null};

    default:
      return state;
  }
}

export function UserProvider({children}) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  const fetchUsers = useCallback(async () => {
    dispatch({type: ActionTypes.FETCH_START});
    try {
        const apiUrl = process.env.API_URL || 'https://jsonplaceholder.typicode.com/users';
        const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      dispatch({type: ActionTypes.FETCH_SUCCESS, payload: data});
    } catch (err) {
      dispatch({
        type: ActionTypes.FETCH_ERROR,
        payload: err.message || 'Something went wrong. Please try again.',
      });
    }
  }, []);

  const setSearch = useCallback(query => {
    dispatch({type: ActionTypes.SET_SEARCH, payload: query});
  }, []);

  const setSelectedUser = useCallback(user => {
    dispatch({type: ActionTypes.SET_SELECTED_USER, payload: user});
  }, []);

  const clearError = useCallback(() => {
    dispatch({type: ActionTypes.CLEAR_ERROR});
  }, []);

  return (
    <UserContext.Provider
      value={{
        ...state,
        fetchUsers,
        setSearch,
        setSelectedUser,
        clearError,
      }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
}
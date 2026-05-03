import { combineReducers } from 'redux';
import { SET_APP_STATE } from './actions';

const initialState = {
  theme: 'dark',
  isMenuOpen: false
};

const appReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_APP_STATE:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

const rootReducer = combineReducers({
  app: appReducer
});

export default rootReducer;

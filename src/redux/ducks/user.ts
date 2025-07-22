import { jwtUtils } from '@/api/utils/jwtUtlis';
import { tokenStorage } from '@/api/utils/tokenStorage';
import { storageHelper } from '@/helper';
import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

export type UserState = {
  id: string;
  email: string;
  name: string;
  role: string;
  accessToken?: string | null;
  refreshToken?: string | null;
  first_name?: string;
  last_name?: string;
  dob?: string;
  phone?: string;
  gender?: string;
  logo_path?: string;
  tokenInfo?: {
    [key: string]: number | string | (string | number)[];
  };
};


const getInitialUserState = (): UserState => {
  const accessToken = tokenStorage.getAccessToken();
  const refreshToken = tokenStorage.getRefreshToken();
  const decoded = jwtUtils.getUserFromToken(accessToken || '');

  return {
    id: decoded?.user_id?.toString() || '',
    email: decoded?.email?.toString() || '',
    name: decoded?.name?.toString() || '',
    role: decoded?.role?.toString() || '',
    accessToken,
    refreshToken,
    tokenInfo: undefined,
  };
};

const initialState: UserState = getInitialUserState();

const user = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<Partial<UserState>>) => {
      return { ...state, ...action.payload };
    },
    clearUser: (
      state,
      action: PayloadAction<{ isRedirect: boolean; isForceClear: boolean }>
    ) => {
      if (action.payload.isForceClear) {
        storageHelper().removeItem('token');
        storageHelper().removeItem('accessToken');
      }

      if (action.payload.isRedirect) {
        return state;
      }

      return {
        ...getInitialUserState(),
        accessToken: null,
        refreshToken: null,
        tokenInfo: undefined,
      };
    },
  },
});

export const currentUser = (state: { user: UserState }) => state.user;
export const { setUser, clearUser } = user.actions;
export default user.reducer;

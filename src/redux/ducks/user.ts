import { tokenStorage } from '@/api/utils/tokenStorage';
import { RolesEnum } from '@/enums';
import { storageHelper } from '@/helper';
import { type PayloadAction, createSlice } from '@reduxjs/toolkit';
import { jwtUtils } from '@/api/utils/jwtUtlis.ts';

export type UserState = {
  id: string;
  email: string;
  name: string;
  role: RolesEnum;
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
  profile_image?: string | null;
  therapist_id?: string;
  client_id?: string;
};

const getInitialUserState = (): UserState => {
  const accessToken = tokenStorage.getAccessToken();
  const refreshToken = tokenStorage.getRefreshToken();
  const userData = localStorage.getItem('user');
  const decoded = jwtUtils.getUserFromToken(accessToken || '');
  if (userData) {
    const parsedData = JSON.parse(userData);
    return {
      ...parsedData,
      accessToken,
      refreshToken,
      tokenInfo: undefined,
    };
  }
  return {
    id: decoded?.id?.toString() || '',
    email: decoded?.email?.toString() || '',
    name: decoded?.name?.toString() || '',
    role: decoded?.role?.toString() || '',
    accessToken,
    refreshToken,
    tokenInfo: undefined,
      ...decoded,
  };
};

const initialState: UserState = getInitialUserState();

const user = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<Partial<UserState>>) => {
      const userDataExists = localStorage.getItem('user');
      if (userDataExists) {
        const parsedData = JSON.parse(userDataExists);
        const userObj = { ...parsedData, ...action.payload };
        localStorage.setItem('user', JSON.stringify(userObj));
      } else {
        localStorage.setItem('user', JSON.stringify(action.payload));
      }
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

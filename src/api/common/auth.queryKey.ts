export const authQueryKey = {
  getUserKey: (params?: object) => ['auth','currentUser', params].filter(Boolean),
  userProfile: (params?: object) => ['auth', 'user', params].filter(Boolean),
  login: (params?: object) =>
    ['login', params].filter((item) => item !== undefined)
};

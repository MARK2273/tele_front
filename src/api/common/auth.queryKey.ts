export const userQueryKey = {
  getUserkey: (params?: object) => ['auth','currentUser', params].filter(Boolean),
  userProfile: (params?: object) => ['auth', 'user', params].filter(Boolean),
};

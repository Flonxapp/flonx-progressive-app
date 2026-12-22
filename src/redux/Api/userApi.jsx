import baseApi from "./baseApi";


const useApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    loginAdmin: builder.mutation({
      query: (data) => {
        return {
          url: "/auth/login",
          method: "POST",
          body: data,
        };
      },
    }),

    resentVerify: builder.mutation({
      query: (data) => {
        return {
          url: "/auth/resend-reset-code",
          method: "POST",
          body: data,
        };
      },
    }),

    getProfile: builder.query({
      query: () => {
        return {
          url: "/user/user-profile",
          method: "GET",
        };
      },
      providesTags: ["updateProfile"],
    }),
    forgotPassword: builder.mutation({
      query: (email) => {
        return {
          url: "/auth/forget-password",
          method: "POST",
          body: email,
        };
      },
    }),
    registerVerify: builder.mutation({
      query: (data) => {
        return {
          url: "/auth/verify-reset-otp",
          method: "POST",
          body: data,
        };
      },
    }),
    resetPassword: builder.mutation({
      query: (data) => {
        return {
          url: "/auth/reset-password",
          method: "POST",
          body: data,
        };
      },
    }),
    // customer accounts
    registerCustomer: builder.mutation({
      query: (data) => ({
        url: "/user/register-user",
        method: "POST",
        body: { ...data, role: "customer" },
      }),
    }),
    verifyEmail: builder.mutation({
      query: (data) => ({
        url: "/user/verify-code",
        method: "POST",
        body: data,
      }),
    }),
    resendVerifyEmail: builder.mutation({
      query: (data) => ({
        url: "/user/resend-verify-code",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useRegisterCustomerMutation,
  useVerifyEmailMutation,
  useResendVerifyEmailMutation,
  useLoginAdminMutation,
  useGetProfileQuery,
  useForgotPasswordMutation,
  useRegisterVerifyMutation,
  useResetPasswordMutation,
  useResentVerifyMutation,
} = useApi;

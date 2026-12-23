import { baseApi } from "./baseApi";

const settingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategory: builder.query({
      query: ({ id }) => {
        return {
          url: `/category/venue-categories/${id}`,
          method: "GET",
          // the API returns only 10 without a limit
          params: { limit: 100 },
        };
      },
      providesTags: ["videos"],
    }),


  }),
});

export const { useGetCategoryQuery} = settingApi;

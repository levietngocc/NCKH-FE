import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers, { getState }) => {
      const token = getState()?.auth?.token;
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: [
    "NhanVien","Tram","Iot","CanhBao","YeuCau","CuuTro","ThongBao","ThongKe","TramSoTan","Auth"
  ],
  endpoints: (build) => ({
    // AUTH
    dangNhap: build.mutation({
      query: (body) => ({ url: "/admin/dang-nhap", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),
    dangXuat: build.mutation({
      query: () => ({ url: "/admin/dang-xuat", method: "POST" }),
      invalidatesTags: ["Auth"],
    }),

    // NHÂN VIÊN
    getNhanVien: build.query({
      query: () => "/admin/nhan-vien/data",
      providesTags: ["NhanVien"],
    }),
    createNhanVien: build.mutation({
      query: (body) => ({ url: "/admin/nhan-vien/create", method: "POST", body }),
      invalidatesTags: ["NhanVien"],
    }),
    updateNhanVien: build.mutation({
      query: ({ id, ...body }) => ({ url: "/admin/nhan-vien/update", method: "POST", body }),
      invalidatesTags: ["NhanVien"],
    }),
    deleteNhanVien: build.mutation({
      query: (id) => ({ url: "/admin/nhan-vien/delete", method: "POST", body: { id } }),
      invalidatesTags: ["NhanVien"],
    }),
    doiTrangThaiNhanVien: build.mutation({
      query: (id) => ({ url: "/admin/nhan-vien/doi-trang-thai", method: "POST", body: { id } }),
      invalidatesTags: ["NhanVien"],
    }),

    // TRẠM (quan-ly-tram) theo endpoints trong dự án cũ
    getTram: build.query({
      query: () => "/nhan-vien/quan-ly-tram/data",
      providesTags: ["Tram"],
    }),
    createTram: build.mutation({
      query: (body) => ({ url: "/nhan-vien/quan-ly-tram/create", method: "POST", body }),
      invalidatesTags: ["Tram"],
    }),
    updateTram: build.mutation({
      query: (body) => ({ url: "/nhan-vien/quan-ly-tram/update", method: "POST", body }),
      invalidatesTags: ["Tram"],
    }),
    deleteTram: build.mutation({
      query: (id) => ({ url: "/nhan-vien/quan-ly-tram/delete", method: "POST", body: { id } }),
      invalidatesTags: ["Tram"],
    }),
    searchTram: build.mutation({
      query: (body) => ({ url: "/nhan-vien/quan-ly-tram/tim-kiem", method: "POST", body }),
    }),

    // IOT
    getIot: build.query({ query: () => "/admin/iot/data", providesTags: ["Iot"] }),
    createIot: build.mutation({ query: (body) => ({ url: "/admin/iot/create", method: "POST", body }), invalidatesTags: ["Iot"] }),
    updateIot: build.mutation({ query: (body) => ({ url: "/admin/iot/update", method: "POST", body }), invalidatesTags: ["Iot"] }),
    deleteIot: build.mutation({ query: (id) => ({ url: "/admin/iot/delete", method: "POST", body: { id } }), invalidatesTags: ["Iot"] }),
    doiTrangThaiIot: build.mutation({ query: (id) => ({ url: "/admin/iot/doi-trang-thai", method: "POST", body: { id } }), invalidatesTags: ["Iot"] }),

    // CẢNH BÁO
    getCanhBao: build.query({ query: () => "/admin/canh-bao/data", providesTags: ["CanhBao"] }),
    createCanhBao: build.mutation({ query: (body) => ({ url: "/admin/canh-bao/create", method: "POST", body }), invalidatesTags: ["CanhBao"] }),

    // CỨU TRỢ & YÊU CẦU
    getCuuTro: build.query({ query: () => "/admin/cuu-tro/data", providesTags: ["CuuTro"] }),
    doiTrangThaiCuuTro: build.mutation({ query: (body) => ({ url: "/admin/cuu-tro/doi-trang-thai", method: "POST", body }), invalidatesTags: ["CuuTro"] }),

    getYeuCau: build.query({ query: () => "/admin/yeu-cau-cuu-tro/data", providesTags: ["YeuCau"] }),
    createYeuCau: build.mutation({ query: (body) => ({ url: "/admin/yeu-cau-cuu-tro/create", method: "POST", body }), invalidatesTags: ["YeuCau"] }),
    updateYeuCau: build.mutation({ query: (body) => ({ url: "/admin/yeu-cau-cuu-tro/update", method: "POST", body }), invalidatesTags: ["YeuCau"] }),
    deleteYeuCau: build.mutation({ query: (id) => ({ url: "/admin/yeu-cau-cuu-tro/delete", method: "POST", body: { id } }), invalidatesTags: ["YeuCau"] }),
    doiTrangThaiYeuCau: build.mutation({ query: (id) => ({ url: "/admin/yeu-cau-cuu-tro/doi-trang-thai", method: "POST", body: { id } }), invalidatesTags: ["YeuCau"] }),

    // THÔNG BÁO
    getThongBao: build.query({ query: () => "/admin/thong-bao/data", providesTags: ["ThongBao"] }),
    createThongBao: build.mutation({ query: (body) => ({ url: "/admin/thong-bao/create", method: "POST", body }), invalidatesTags: ["ThongBao"] }),
    updateThongBao: build.mutation({ query: (body) => ({ url: "/admin/thong-bao/update", method: "POST", body }), invalidatesTags: ["ThongBao"] }),
    deleteThongBao: build.mutation({ query: (id) => ({ url: "/admin/thong-bao/delete", method: "POST", body: { id } }), invalidatesTags: ["ThongBao"] }),
    doiTrangThaiThongBao: build.mutation({ query: (id) => ({ url: "/admin/thong-bao/doi-trang-thai", method: "POST", body: { id } }), invalidatesTags: ["ThongBao"] }),

    // TRẠM SƠ TÁN
    getTramSoTan: build.query({ query: () => "/admin/tram-so-tan/data", providesTags: ["TramSoTan"] }),
    getTramSoTanDataTram: build.query({ query: () => "/admin/tram-so-tan/data-tram" }),
    createTramSoTan: build.mutation({ query: (body) => ({ url: "/admin/tram-so-tan/create", method: "POST", body }), invalidatesTags: ["TramSoTan"] }),
    updateTramSoTan: build.mutation({ query: (body) => ({ url: "/admin/tram-so-tan/update", method: "POST", body }), invalidatesTags: ["TramSoTan"] }),
    deleteTramSoTan: build.mutation({ query: (id) => ({ url: "/admin/tram-so-tan/delete", method: "POST", body: { id } }), invalidatesTags: ["TramSoTan"] }),
    doiTrangThaiTramSoTan: build.mutation({ query: (id) => ({ url: "/admin/tram-so-tan/doi-trang-thai", method: "POST", body: { id } }), invalidatesTags: ["TramSoTan"] }),

    // THỐNG KÊ
    getThongKeData: build.query({ query: () => "/admin/thong-ke/data", providesTags: ["ThongKe"] }),
    getThongKeDataIOT: build.query({ query: () => "/admin/thong-ke/dataIOT", providesTags: ["ThongKe"] }),
    getThongKeLayDate: build.query({ query: () => "/admin/thong-ke/laydate", providesTags: ["ThongKe"] }),
  }),
});

export const {
  useDangNhapMutation, useDangXuatMutation,
  useGetNhanVienQuery, useCreateNhanVienMutation, useUpdateNhanVienMutation, useDeleteNhanVienMutation, useDoiTrangThaiNhanVienMutation,
  useGetTramQuery, useCreateTramMutation, useUpdateTramMutation, useDeleteTramMutation, useSearchTramMutation,
  useGetIotQuery, useCreateIotMutation, useUpdateIotMutation, useDeleteIotMutation, useDoiTrangThaiIotMutation,
  useGetCanhBaoQuery, useCreateCanhBaoMutation,
  useGetCuuTroQuery, useDoiTrangThaiCuuTroMutation,
  useGetYeuCauQuery, useCreateYeuCauMutation, useUpdateYeuCauMutation, useDeleteYeuCauMutation, useDoiTrangThaiYeuCauMutation,
  useGetThongBaoQuery, useCreateThongBaoMutation, useUpdateThongBaoMutation, useDeleteThongBaoMutation, useDoiTrangThaiThongBaoMutation,
  useGetTramSoTanQuery, useGetTramSoTanDataTramQuery, useCreateTramSoTanMutation, useUpdateTramSoTanMutation, useDeleteTramSoTanMutation, useDoiTrangThaiTramSoTanMutation,
  useGetThongKeDataQuery, useGetThongKeDataIOTQuery, useGetThongKeLayDateQuery
} = api;

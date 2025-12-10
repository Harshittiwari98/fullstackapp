import axios from "axios";
import { API_BASE } from "../api/config";

const axiosInstance = axios.create({
  baseURL: API_BASE,
});

const dataProvider = {
  getList: async ({ resource }) => {
    const { data } = await axiosInstance.get(`/api/${resource}`);
    return {
      data,
      total: data.length,
    };
  },

  getOne: async ({ resource, id }) => {
    const { data } = await axiosInstance.get(`/api/${resource}/${id}`);
    return {
      data,
    };
  },

  create: async ({ resource, variables }) => {
    console.log("dataProvider create called", { resource, variables });
    const formData = new FormData();
    for (const key in variables) {
      if (key === "image" && variables[key]?.[0]?.originFileObj) {
        formData.append(key, variables[key][0].originFileObj);
      } else {
        // Handle undefined/null to avoid sending "undefined" string
        if (variables[key] !== undefined && variables[key] !== null) {
            formData.append(key, variables[key]);
        }
      }
    }
    
    // Log FormData entries for debugging
    for (var pair of formData.entries()) {
        console.log(pair[0]+ ', ' + pair[1]); 
    }

    try {
        const { data } = await axiosInstance.post(`/api/${resource}`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        console.log("dataProvider create success", data);
        return {
          data,
        };
    } catch (error) {
        console.error("dataProvider create error", error);
        throw error;
    }
  },

  update: async ({ resource, id, variables }) => {
    const formData = new FormData();
    for (const key in variables) {
      if (key === "image" && variables[key]?.[0]?.originFileObj) {
        formData.append(key, variables[key][0].originFileObj);
      } else if (key === "image" && typeof variables[key] === "string") {
          // If image is a string (URL), only append if it's not empty/undefined/null
          if (variables[key]) {
              formData.append(key, variables[key]);
          }
      }
       else {
        if (variables[key] !== undefined && variables[key] !== null) {
            formData.append(key, variables[key]);
        }
      }
    }

    const { data } = await axiosInstance.put(`/api/${resource}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return {
      data,
    };
  },

  deleteOne: async ({ resource, id }) => {
    const { data } = await axiosInstance.delete(`/api/${resource}/${id}`);
    return {
      data,
    };
  },

  getApiUrl: () => API_BASE,
};

export default dataProvider;

import envs from "./envs";

const host = envs?.REACT_APP_CMS_HOST;

const constants = {
  host,
  url: {
    login: `${host}/auth/local`,
    register: `${host}/auth/local/register`,
    logout: `${host}/auth/local/logout`,
    forgotPassword: `${host}/auth/local/forgot-password`,
    resetPassword: `${host}/auth/local/reset-password`,
    changePassword: `${host}/auth/local/change-password`,
  },
  route: {
    login: "/login",
    register: "/register",
    logout: "/logout",
    forgotPassword: "/forgot-password",
    resetPassword: "/reset-password",
    changePassword: "/change-password",
  },
  components: {
    methods: [
      { value: "GET", label: "GET" },
      { value: "PUT", label: "PUT" },
      { value: "POST", label: "POST" },
    ],
  }
};

export default constants;
import envs from "./envs";

const host = envs?.CMS_HOST;

const constants = {
  host,
  url: {
    register: `${host}/custom/register`,
    login: `${host}/auth/local`,
    userMe: `${host}/users/me`,
  },
  route: {
    root: "/",
    landing: "/landing",
    login: "/login",
    registration: "/registration",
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
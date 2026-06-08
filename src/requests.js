const API_KEY = "23522483-c8b2ef7c253db8af7eecfef1c";

const requests = {
  allvideo: `/videos/?key=${API_KEY}&q=${encodeURIComponent("nature")}`,
};
export default requests;

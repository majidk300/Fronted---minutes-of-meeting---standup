import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
});

export default {
  signup(userData) {
    const formData = new FormData();

    formData.append(
      "data",
      new Blob(
        [
          JSON.stringify({
            name: userData.name,
            email: userData.email,
            password: userData.password,
            company: userData.company,
            companyCode: userData.companyCode,
          }),
        ],
        { type: "application/json" },
      ),
    );

    if (userData.photo) {
      formData.append("profilePhoto", userData.photo);
    }

    return apiClient.post("/auth-api/signup", formData);
  },

  // login(credentials){
  //     return apiClient.post('/auth-api/login',credentials);
  // },

  // getUserData(jwt){
  //     return apiClient.get('/auth-api/userDetails' , {

  //         headers:{
  //             Authorization: `Bearer ${jwt}`,
  //         },

  //     });

  // },

  // logout() {
  //     // Clear the authorization header
  //     delete apiClient.defaults.headers.common['Authorization'];

  //     // Make the logout API call
  //     return apiClient.post('/api/logout', {}, {
  //         headers: {
  //             Authorization: `Bearer ${localStorage.getItem('token') || localStorage.getItem('jwtToken')}`,
  //         },
  //     });
  // },
};

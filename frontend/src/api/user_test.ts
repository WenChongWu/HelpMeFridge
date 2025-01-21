import {loginUser, registerUser, getAuthToken} from './user_api';


registerUser("peter10", "peter10@asd.de", "password123").then((response) => {
  console.log(response);
});

/*const loginDetailsUser = await loginUser("peter1@asd.de", "password123")
console.log(loginDetailsUser.token)*/

/*
loginUser("john1@example.com", "mypassword").then((response) => {
  console.log(response);
});
*/

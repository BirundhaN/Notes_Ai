import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

export default function Login() {
  const handleSuccess = async (credentialResponse) => {
    try {
      // Send Google credential to backend
      const res = await axios.post("http://localhost:5000/auth/google/token", {
        token: credentialResponse.credential,
      });

      // Save backend JWT to localStorage
      localStorage.setItem("token", res.data.token);

      // Redirect to dashboard/home
      window.location.href = "/home";
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => console.log("Login Failed")}
      />
    </div>
  );
}

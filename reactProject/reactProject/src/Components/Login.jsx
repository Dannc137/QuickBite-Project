import { useState } from "react";
import { useAuth } from "../Context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import styles from "./auth.module.css";
import toast from "react-hot-toast";
import useScrollToTop from "../Hooks/useScrollToTop";

export default function Login() {
  useScrollToTop();
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
    const [error, setError] = useState("");
  const [eyeOpen, setEyeOpen] = useState(false);
  const [password, setPassword] = useState("");

  const from = location.state?.from || "/";

  const handleSubmit = (e) => {
    e.preventDefault();

    // fake validation (for now)
    if (!email || !password) return;

    try{
        login({ email , password});
        toast.dismiss();
        toast.success('Welcome back 👋');
        navigate(from, { replace: true });
    }catch(err){
        setError(err.message);
    }
  };

  return (
    <div className={styles.authPage}>
      <form className={styles.authCard} onSubmit={handleSubmit}>
        <h2>Welcome Back 👋</h2>
        <p>Log in to continue your order</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          className={styles.input}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className={styles.passwordContainer}>
          <input
            type={eyeOpen == true ? "text" : "password"}
            placeholder="Password"           
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

            {eyeOpen == true ? (
          <FaEyeSlash
            className={styles.eyeIcon}
            onClick={() => setEyeOpen((prevValue) => !prevValue)}
          />
            ) : (
          <FaEye
            className={styles.eyeIcon}
            onClick={() => setEyeOpen((prevValue) => !prevValue)}
          />
            )}
        </div>

        <button type="submit" className={styles.CardBtn}>Login</button>

        <span className={styles.switch}>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </span>
        {error && <span className={styles.error}>{error}</span>}
      </form>
    </div>
  );
}

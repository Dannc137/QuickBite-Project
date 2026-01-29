import { useState } from "react";
import { useAuth } from "../Context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import styles from "./auth.module.css";
import useScrollToTop from "../Hooks/useScrollToTop";

export default function Signup() {
  useScrollToTop();
  
  const { signup } = useAuth();
  const navigate = useNavigate();
    const [eyeOpen, setEyeOpen] = useState(false);
    const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirm) {
    setError("All fields are required");
    return;
    }

    if (form.password !== form.confirm) {
    setError("Passwords do not match");
    return;
  }

    try{
        signup({
          name: form.name,
          email: form.email,
          password: form.password,
        });
    
        navigate("/");
    }catch(err){
        setError(err.message);
    }
  };

  return (
    <div className={styles.authPage}>
      <form className={styles.authCard} onSubmit={handleSubmit}>
        <h2>Create Account 🍔</h2>
        <p>Join QuickBite today</p>

        <input name="name" placeholder="Full Name" onChange={handleChange} className={styles.input} />
        <input name="email" placeholder="Email" onChange={handleChange} className={styles.input} />
        
        <div className={styles.passwordContainer}>
                  <input
                    type={eyeOpen == true ? "text" : "password"}
                    placeholder="Password"           
                    name="password"
                    onChange={handleChange}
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
        <div className={styles.passwordContainer}>
                  <input
                    type={eyeOpen == true ? "text" : "password"}
                    placeholder="Confirm Password"           
                    name="confirm"
                    onChange={handleChange}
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

        <button type="submit" className={styles.CardBtn}>Sign Up</button>

        <span className={styles.switch}>
          Already have an account? <Link to="/login">Login</Link>
        </span>
        {error && <span className={styles.error}>{error}</span>}
      </form>
    </div>
  );
}

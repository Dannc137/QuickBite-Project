import React, { useState } from 'react';
import { useAuth } from '../Context/AuthContext';
import { useNavigate } from 'react-router-dom';
import styles from './myaccount.module.css';
import { FaUser, FaEnvelope, FaSignOutAlt, FaPen, FaSave, FaEyeSlash, FaEye } from 'react-icons/fa';
import { FaRegEnvelope } from "react-icons/fa6";
import toast from 'react-hot-toast';
import { GoPerson, GoPencil} from 'react-icons/go';
import { LuLogOut } from "react-icons/lu";
import { useOrders } from '../Context/OrderContext';
import { useReservations } from '../Context/ReservationContext';

export default function MyAccount() {
    const { user, updateUser, logout, updateUserPassword } = useAuth();
    const navigate = useNavigate();   
  
    const { orders} = useOrders();
    const { reservations } = useReservations();
    const userOrders = orders.filter(o => o.userId === user.id);
    const userReservations = reservations.filter(r => r.userId === user.id);

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');



    const [eyeOpen, setEyeOpen] = useState(false);

    


  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleCancel = () => {
      setForm({
    name: user?.name || '',
    email: user?.email || '',
  });

    setCurrentPassword('');
  setNewPassword('');
  setConfirmPassword('');

  setEditing(false);
  }


const handleSave = () => {
  const updatedUser = {
    ...user,          // keep id and anything else
    name: form.name || user.name,
    email: form.email || user.email,
  };

  updateUser(updatedUser);

  // Password logic remains the same
  const wantsPasswordChange = currentPassword || newPassword || confirmPassword;

  if (wantsPasswordChange) {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.dismiss();
      toast.error('Please fill all password fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.dismiss();
      toast.error('New passwords do not match');
      return;
    }

    const result = updateUserPassword(user.id, currentPassword, newPassword);

    if (!result.success) {
      toast.dismiss();
      toast.error(result.message);
      return;
    }
  }

  toast.dismiss();
  toast.success('Account updated successfully');

  setCurrentPassword('');
  setNewPassword('');
  setConfirmPassword('');
  setEditing(false);
};





  return (
    <div className={styles.page}>
      <div className={styles.container}>

        {/* HEADER */}
        <div className={styles.header}>
          <h1>My Account</h1>
          <p>Manage your profile and account settings</p>
        </div>

        <div className={styles.Cardshi}>
            <div className={styles.profileCard}>

                {/* BANNER */}
                <div className={styles.banner}>
                    <div className={styles.avatar}>
                    <GoPerson />
                    </div>
                    <div>
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                    </div>
                </div>

                {/* PROFILE INFO */}
                <div className={styles.profileInfo}>
                    <div className={styles.infoHeader}>
                    <h3>Profile Information</h3>

                    {!editing ? (
                        <button
                        className={styles.editBtn}
                        onClick={() => setEditing(true)}
                        >
                        <GoPencil /> Edit Profile
                        </button>
                    ) : (
                        <div className={styles.actionBtns}>
                        <button
                            className={styles.saveBtn}
                            onClick={handleSave}
                        >
                            <FaSave /> Save
                        </button>
                        <button
                            className={styles.cancelBtn}
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                        </div>
                    )}
                    </div>

                    {/* FIELDS */}
                    <div className={styles.fields}>

                        {/* NAME */}
                        <div className={styles.field}>
                            <label> <GoPerson /> Full Name </label>
                            <input
                            className={styles.input}
                            disabled={!editing}
                            value={form.name}
                            onChange={e =>
                                setForm({ ...form, name: e.target.value })
                            }
                            />
                        </div>

                        {/* EMAIL */}
                        <div className={styles.field}>
                            <label> <FaRegEnvelope /> Email Address </label>
                            <input
                            className={styles.input}
                            disabled={!editing}
                            value={form.email}
                            onChange={e =>
                                setForm({ ...form, email: e.target.value })
                            }
                            />
                        </div>

                    </div>

                    <div className={styles.changePassword}>
                        <h3>Change Password</h3>

                        <div className={styles.field}>
                            <label>Current Password</label>
                            <div className={!editing ? `${styles.passwordContainer} ${styles.fieldDisabled}` : styles.passwordContainer}>
                            <input
                            disabled={!editing}
                            className={styles.passwordInput}
                            type={eyeOpen == true ? "text" : "password"}        
                            name="currrentPassword"
                            value={currentPassword}
                            onChange={e => setCurrentPassword(e.target.value)}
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
                        </div>

                        <div className={styles.field}>
                            <label>New Password</label>
                            <div className={!editing ? `${styles.passwordContainer} ${styles.fieldDisabled}` : styles.passwordContainer}>
                                <input
                                disabled={!editing}
                                className={styles.passwordInput}
                                type={eyeOpen == true ? "text" : "password"}        
                                name="newPassword"
                                value={newPassword}
                                onChange={e => setNewPassword(e.target.value)}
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
                        </div>

                        <div className={styles.field}>
                            <label>Confirm New Password</label>
                            <div className={!editing ? `${styles.passwordContainer} ${styles.fieldDisabled}` : styles.passwordContainer}>
                                <input
                                className={styles.passwordInput}
                                disabled={!editing}
                                type={eyeOpen == true ? "text" : "password"}        
                                name="confirmPassword"
                                value={confirmPassword}
                                onChange={e => setConfirmPassword(e.target.value)}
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
                        </div>

                        



                        {/* <button onClick={handleChangePassword} className={styles.saveBtn}>Change Password</button> */}
                    </div>
                </div>
            </div>

            {/* STATS */}
            <div className={styles.stats}>

            <div className={styles.statCard}>
                <h4>Total Orders</h4>
                <span>{userOrders.length || 0}</span>
                <p>Delivery orders placed</p>
            </div>

            <div className={styles.statCard}>
                <h4>Total Reservations</h4>
                <span>{userReservations.length || 0}</span>
                <p>Table reservations made</p>
            </div>

            </div>

            {/* LOGOUT */}
            <div className={styles.logoutCard}>
            <h3>Account Actions</h3>
            <button
                onClick={() => {
                logout();
                navigate('/login');
                }}
                className={styles.logoutBtn}
            >
                <LuLogOut /> Logout
            </button>
            </div>
        </div>
      </div>
    </div>
  );
}

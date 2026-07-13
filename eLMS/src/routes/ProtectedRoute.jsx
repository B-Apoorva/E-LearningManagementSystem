import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { RoleContext } from "../context/RoleContext";

function ProtectedRoute({ children, allowedRole }) {
  const context = useContext(RoleContext);
  //Reads the global user roles stored after login, without prop drilling
  const role = context?.role || localStorage.getItem("role"); //if user refreshes page, Context resets. LocalStorage persists roles

  if (!role) {
    return <Navigate to="/" />;
  } //not loggedIn/ kicks to login page

  // single role
  if (typeof allowedRole === "string") {
    if (role !== allowedRole) {
      return <Navigate to="/" />;
    }
  } //loggedIn but wrong role

  // multiple roles
  if (Array.isArray(allowedRole)) {
    if (!allowedRole.includes(role)) {
      return <Navigate to="/" />; //router redirect, changes url without page reload
    }
  }

  return children;
  //if checks pass, render data
}

export default ProtectedRoute;

import { useDispatch } from "react-redux";
import { loginAs } from "../features/user/userSlice";

export default function Login(){
  const dispatch = useDispatch();
  const go = (role) => dispatch(loginAs({ role, profile:{ name:"Ngọc" }}));

  return (
    <div className="h-screen grid place-items-center">
      <div style={{padding:20, borderRadius:12, boxShadow:"0 8px 24px rgba(0,0,0,.1)"}}>
        <h1 style={{fontSize:18, fontWeight:600, marginBottom:12}}>Đăng nhập nhanh</h1>
        <div style={{display:"flex", gap:12}}>
          <button onClick={()=>go("user")}>Login User</button>
          <button onClick={()=>go("admin")}>Login Admin</button>
        </div>
      </div>
    </div>
  );
}

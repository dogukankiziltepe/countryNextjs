import { use, useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { setUser,clearUser } from "../../store/userSlice";
import Link from "next/link";
export default function Login() {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user.user);
    const blog = useSelector((state) => state.blog.blog);
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");


    function userLogin(){
        dispatch(setUser({id:1,name:username}));
    }

    return (
        <div>
            <h1>Login Page</h1>
            <Link href="/blog">Go to Blog</Link>    
            {user ? <div>
                <h2>Welcome, {user.name}</h2>
                <button onClick={() => dispatch(clearUser())}>Logout</button>
            </div> : <div>
                <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button onClick={userLogin}>Login</button>
            </div>}
        </div>
    );
}
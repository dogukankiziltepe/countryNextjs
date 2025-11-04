import { useSelector } from "react-redux";

export default function Blog() {
  const user = useSelector((state) => state.user.user);
  if(!user) return <div>Please login to view the blog.</div>
  else
  return <div>Blog Page {user.name}</div>;

  
}
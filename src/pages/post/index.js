import { useState } from "react";
import PostLayout from "./_layout";

export default function Post({posts}) {
    const[count, setCount] = useState(0);   
    
    return <PostLayout isim={"Doğukan"}>
        
        <div>
            <button onClick={() => setCount(count + 1)}>Arttır</button>
            <button onClick={() => setCount(count - 1)}>Azalt</button>

            <p>Gösterilen Post Sayisi : {count}</p>
            {
                count === 0 
                ? (<p>Gösterilecek Post Yok! Görmek için lütfen butona basınız</p>)
                : posts.slice(0,count).map((post,index) => (
                    <div key={index}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <hr />
                    </div>
                ))
            }
        </div>
    </PostLayout>
}


export async function getServerSideProps() {
    const posts = await fetch('https://jsonplaceholder.typicode.com/posts')
    const data = await posts.json();
    console.log(data);
    return {
        props: {
            posts: data
        }
    }
}
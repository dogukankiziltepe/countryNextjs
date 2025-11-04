export default function PostLayout({children, isim}) {
    return (
        <div>
            <h1>Post Layout {isim}</h1>
            {children}
            <hr />
        </div>
    );
}

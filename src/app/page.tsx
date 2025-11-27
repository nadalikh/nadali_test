import Card from '@/app/components/Card';

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export const metadata = {
    title: 'Dashboard',
    description: 'Dashboard with public API data',
};

export default async function DashboardPage() {
    const posts = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=8')
        .then(res => res.json());

    return (
        <>
            <div className="p-6">
                <h1 className="text-2xl mb-4 font-semibold">Dashboard</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {posts.map((post: Post) => (
                        <Card key={post.id}>
                            <h3 className="font-semibold">{post.title}</h3>
                            <p className="text-sm mt-2">{post.body}</p>
                        </Card>
                    ))}
                </div>
            </div>
            <a href={"./register"}>to register</a>
        </>
    );

}

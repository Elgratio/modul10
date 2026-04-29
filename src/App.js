import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Data untuk Cards
    const response = {
        page: 1,
        results: [
        {
            userId: 1,
            id: 1,
            title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
            body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
            image: "https://picsum.photos/500",
        },
        {
            userId: 1,
            id: 2,
            title: "qui est esse",
            body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
            image: "https://picsum.photos/501",
        },
        {
            userId: 1,
            id: 3,
            title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
            body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
            image: "https://picsum.photos/502",
        }
        ]
    };

    // State untuk Counter
    const [count, setCount] = useState(0);

    // UseEffect untuk menampilkan alert ketika count habis dibagi 10
    useEffect(() => {
        if (count !== 0 && count % 10 === 0) {
        alert(`Nilai ${count} habis dibagi 10!`);
        }
    }, [count]);

    return (
        <div className="min-h-screen bg-gray-100">
        {/* Navigation Bar */}
        <nav className="bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
                {/* Nama */}
                <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-gray-800">Nama Anda</h1>
                </div>
                
                {/* Menu Items */}
                <div className="flex space-x-8">
                <a href="#home" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                    Home
                </a>
                <a href="#profile" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                    Profile
                </a>
                <a href="#contact" className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">
                    Contact
                </a>
                </div>
            </div>
            </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-12 px-4">
            {/* Counter Demo Section */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Counter Demo</h2>
            <div className="text-center">
                <div className="text-6xl font-bold text-blue-600 mb-8">{count}</div>
                <div className="flex justify-center gap-4">
                <button
                    onClick={() => setCount(count + 1)}
                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
                >
                    +
                </button>
                <button
                    onClick={() => setCount(0)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
                >
                    Reset
                </button>
                <button
                    onClick={() => setCount(count - 1)}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
                >
                    -
                </button>
                </div>
            </div>
            </div>

            {/* Cards Grid Section */}
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Latest Posts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {response.results.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                />
                <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-3 capitalize">
                    {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                    {item.body.replace(/\n/g, ' ').substring(0, 100)}...
                    </p>
                    <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">User ID: {item.userId}</span>
                    <button className="text-blue-500 hover:text-blue-600 font-medium text-sm">
                        Read More →
                    </button>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </main>
        </div>
    );
}

export default App;
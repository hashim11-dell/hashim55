'use client';
import { useState, useEffect } from 'react';

interface User {
  id?: number;
  name: string;
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState('');

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const addUser = async () => {
    if (!name) return;
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      setUsers([...users, { name }]);
      setName('');
    }
  };

  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl mb-5">Database Management Intro</h1>
      <input
        type="text"
        placeholder="Enter user name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 mr-2"
      />
      <button onClick={addUser} className="bg-blue-500 text-white p-2 rounded">
        Add User
      </button>

      <h2 className="text-2xl mt-5">Users List:</h2>
      <ul className="mt-3">
        {users.map((user, index) => (
          <li key={index}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

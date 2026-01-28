import { cookies } from 'next/headers';
import Link from 'next/link';
import { Table } from "./components/table";

export default async function Home() {
  const cookie = (await cookies()).get("grupofawtoken");

    const TOKEN = cookie?.value

  const usersResponse = await fetch('http://localhost:3333/api/users', {
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${TOKEN}`,
  }
  })

  const users = await usersResponse.json()

  return (
    <div className="">
      <div className='w-full py-8 bg-green-400'>
        <div className='flex justify-center'>
          <nav>
            <ul className='flex items-center gap-4'>
              <li className='font-bold text-white border-b-2 border-white border-spacing-2.5'>
                <Link href="/">Home</Link>
              </li>
              <li className='font-bold text-white'>
                <Link href="/perfil/">Perfil</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <Table users={users} token={TOKEN} />
    </div>
  )
}
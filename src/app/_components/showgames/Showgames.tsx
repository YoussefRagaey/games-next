import { game } from '@/types/game'
import { log } from 'node:console'
import React from 'react'
import Image from "next/image";
import Link from 'next/link';

export default function Showgames({data}:{data:game[]}) {
  return <>
          {data.map((game:game)=><div key={game.id} className="lg:w-1/4 sm:w-100 md:w-1/2 hover:cursor-pointer font-[cursive]">
          <Link href={`/${game.id}`}>
        <div className="p-2.5 border rounded-xl m-2 hover:scale-105 transition-all duration-300 grayscale-70 hover:grayscale-0">
          <Image width={100} height={100} src={game.thumbnail} className="rounded-xl w-full" alt={game.title} />
          <div className="flex justify-between text-white font-medium text-[14px] py-1 items-center">
            <p>{game.title}</p>
            <p className="bg-blue-500 rounded-[5px] p-1 font-bold text-[12px]">Free</p>
          </div>
          <div className="text-center text-gray-600 min-h-[7vh]">
            {game.short_description.slice(0,57)}
          </div>
          <div className="flex justify-between text-white font-bold text-[11px] mt-10 border-black border-t pt-4 ">
            <p className="bg-[#3a3c3e] rounded-[5px] p-1 font-bold text-[12px]">{game.genre}</p>
            <p className="bg-[#3a3c3e] rounded-[5px] p-1 font-bold text-[12px]">{game.platform}</p>
          </div>
        </div>
          </Link>
        </div>
      )}




  </>
}

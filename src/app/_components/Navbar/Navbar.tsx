"use client"
import { Params } from 'next/dist/server/request/params'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation';
import React from 'react'

export default function Navbar() {
let path=usePathname()
console.log(path);

  return<>
          <nav className="w-[70%]  sticky top-0  z-50 -bottom-7 flex items-center justify-between  mx-auto bg-[#3a497a] drop-shadow-xl/50 p-3 rounded-3xl font-[cursive]">
            <div className="flex items-center gap-2">
              <Image src={"/logo-sm.png"} alt="logo" width={50} height={50}/>
              <p className="text-white text-[20px] ">Game Reviews</p>
            </div>
            <div>
              <ul className="flex flex-col md:flex-row text-white gap-4 font-normal text-[12px]">
                <li className={`hover:text-[#09c] transition-all cursor-pointer ${path=="/" ? "active" : ""} `}><Link href={`/`}>MMORPG</Link></li>
                <li className={`hover:text-[#09c] transition-all cursor-pointer ${path=="/shooter" ? "active" : ""} `}><Link href={`/shooter`}>SHOOTER</Link></li>
                <li className={`hover:text-[#09c] transition-all cursor-pointer ${path=="/sailing" ? "active" : ""} `}><Link href={`/sailing`}>SAILING</Link></li>
                <li className={`hover:text-[#09c] transition-all cursor-pointer ${path=="/permadeath" ? "active" : ""} `}><Link href={`/permadeath`}>PERMADEATH</Link></li>
                <li className={`hover:text-[#09c] transition-all cursor-pointer ${path=="/superhero" ? "active" : ""} `}><Link href={`/superhero`}>SUPERHERO</Link></li>
                <li className={`hover:text-[#09c] transition-all cursor-pointer ${path=="/pixel" ? "active" : ""} `}><Link href={`/pixel`}>PIXEL</Link></li>
              </ul>
            </div>
          </nav>
  
  </>
}

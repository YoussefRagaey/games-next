import { Params } from 'next/dist/server/request/params';
import { log } from 'node:console'
import React from 'react'
import { callgameaction } from '../_action/callgame.action';
import Image from 'next/image';
import { sgame } from '@/types/singlegame';
import Link from 'next/link';

export default async function gameid({params}:{params:Params}) {
    console.log(await params);
    
    let {gameid}=await params
    // console.log(gameid);
    let data:sgame=await callgameaction(gameid)
    // console.log(data);
    
  return <>
  <div className='bg-[#272b30] font-[cursive]'>

    <div className=" min-h-screen text-white w-[80%] mx-auto p-5">
        <div className="flex font-medium text-[28px] py-5">
            <p>Details Game</p>
           <button type="button" className="text-body bg-transparent hover:bg-neutral-tertiary hover:text-heading rounded-base text-sm w-9 h-9 ms-auto inline-flex justify-center items-center">
            <Link href={`/`}>
                <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18 17.94 6M18 18 6.06 6" /></svg>
                <span className="sr-only">Close modal</span>
            </Link>
            </button>


        </div>
        <div className="flex md:flex-row flex-col gap-4">
            <div className='lg:w-35/100 w-full'><Image className='w-full' src={data.thumbnail} alt={data.title} width={500} height={500}/></div>
            <div className='lg:w-65/100 w-full'>
                <p className='font-medium text-[28px]'>Title : {data.title}</p>
                <p className='text-[16px]'>Category: <span className='text-black bg-[#0ccaf0] p-1 text-[12px] rounded-[7px]'>{data.genre}</span></p>
                <p className='text-[16px] py-2'>Platform: <span className='text-black bg-[#0ccaf0] p-1 text-[12px] rounded-[7px]'>{data.platform}</span></p>
                <p className='text-[16px]'>Status: <span className='text-black bg-[#0ccaf0] p-1 text-[12px] rounded-[7px]'>{data.status}</span></p>
                <p className='py-4 text-[14px]'>{data.description}</p>
                <a className='border border-[#ffc108] rounded-[7px] p-2 my-2 font-normal text-[16px] hover:bg-[#ffc108] transition-all' target='_blank' href={data.game_url}>Show game</a>
            </div>
        </div>
  </div>
  </div>
  </>
}

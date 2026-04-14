import { game } from "@/types/game";
import { log } from "console";
import Image from "next/image";
import { callapiaction } from "./_action/callapi.action";
import Showgames from "./_components/showgames/Showgames";
import { Params } from "next/dist/server/request/params";
import Navbar from "./_components/Navbar/Navbar";
// import { useState } from "react";

export default async function Home() {

// let cate="mmorpg"
let data=await callapiaction("mmorpg")

// console.log(data);
// let gdata = await callapiaction();

  return <>
    <div className="bg-[#272b30] min-h-screen">
      <div className="  bg-[url(/wraper.png)] h-[30vh]  bg-no-repeat bg-cover bg-center">
      </div>
        <Navbar/>
      <div className="w-[80%] mx-auto flex flex-wrap py-10">
        <Showgames data={data}/>
      </div>
    </div>
  </>
}

import { game } from "@/types/game";
import { log } from "console";
import Image from "next/image";
import { Params } from "next/dist/server/request/params";
import { callapiaction } from "../_action/callapi.action";
import Navbar from "../_components/Navbar/Navbar";
import Showgames from "../_components/showgames/Showgames";
// import { useState } from "react";

export default async function permadeath() {

// let cate="permadeath"
let data=await callapiaction("permadeath")

// console.log(data);
// let gdata = await callapiaction();

  return <>
    <div className="bg-[#272b30] min-h-screen">
      <div className=" relative bg-[url(/wraper.png)] h-[30vh]  bg-no-repeat bg-cover bg-center">
      </div>
        <Navbar/>
      <div className="w-[80%] mx-auto flex flex-wrap py-10">
        <Showgames data={data}/>
      </div>
    </div>
  </>
}

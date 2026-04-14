"use server"



export async function callgameaction(gameid:any) {
    console.log(gameid);

const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${gameid}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': `${process.env.KEY}`,
		'x-rapidapi-host': `${process.env.HOST}`,
		'Content-Type': 'application/json'
	}
};

const response = await fetch(url, options);
const result = await response.json();
    return result
}
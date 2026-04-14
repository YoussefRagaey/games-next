"use server"
export async function callapiaction(cate:string) {
const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${cate}`;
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
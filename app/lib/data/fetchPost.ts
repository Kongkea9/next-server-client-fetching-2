
const BASE_API = process.env.NEXT_PUBLIC_API_URL
export async function loadPost(){

    const data = await fetch(`${BASE_API}posts`);
    const result = data.json();
    return result;

}


export async function loadPostById(id: string){
     const data = await fetch(`${BASE_API}posts/${id}`);
    const result = data.json();
    return result;
}



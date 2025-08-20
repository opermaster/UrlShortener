import { useState, useEffect } from 'react'
import ShortUrlElem from "./ShortUrlElem";
import NewUrlForm from "./NewUrlForm";
import ShortUrlsList from "./ShortUrlsList";

function ShortUrlsPage(){
	const [count, setCount] = useState(0);
	const [message, setMessage] = useState("");
	const [loading, setLoading] = useState(true);
	const [urls, setUrls] = useState([]);

	const token = localStorage.getItem("jwt");
	useEffect(() => {
    async function getUrls() {
    	
    		const response = await fetch("https://localhost:7166/shorturl", {
    			method: "GET",
    			headers: {
    				"Content-Type": "application/json"
    			}
    		});
    		if (!response.ok) {
    			throw new Error(`Error: ${response.status}`);
    		}
    		const data = await response.json();
    		setUrls(data);
    		setLoading(false);
    	
    }

    getUrls();
  	}, []);
  	if (loading) return <p>Загрузка...</p>;
	async function createUrl(){
        const url = "https://localhost:7166/shorturl/create";
        const response = await fetch(url,{
        	method:"POST",
        	headers:{
        		"Content-Type": "application/json",
          		"Authorization": `Bearer ${token}`
        	},
        	body: JSON.stringify({ OriginalUrl: newUrl })
        })
        if (!response.ok) {
            if(response.status === 409) setMessage("User with this login already exist");
            else if(response.status === 401) setMessage("User was not autorized");
            else setMessage(` Error: ${response.status}`);
            return;

		}
		const data = await response.json();
		setUrls((prev) => [data, ...prev]);
		setMessage("New url was added");
	}
	async function getShortUrls(){
        const url = "https://localhost:7166/shorturl";
        const response = await fetch(url,{
        	method:"GET",
        	headers:{
        		"Content-Type": "application/json",
          		"Authorization": `Bearer ${token}`
        	}
        })
        if (!response.ok) {
            alert(` Error: ${response.status}`);
            return;
        }  
	}
	
	return (<>
		<h1>ShortUrlsPage</h1>
		<ShortUrlsList urls = {urls} setUrls={setUrls} token={token}/>
	</>
	)
}

export default ShortUrlsPage;
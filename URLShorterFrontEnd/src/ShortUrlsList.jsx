import NewUrlForm from "./NewUrlForm";
import ShortUrlElem from "./ShortUrlElem";
function ShortUrlsList({ urls, setUrls, token }) {
  async function addUrl(newUrl) {
    const response = await fetch("https://localhost:7166/shorturl/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ originalUrl: newUrl })
    });

    if (!response.ok) {
      if (response.status === 409) return { success: false, message: "URL already exists" };
      if (response.status === 401) return { success: false, message: "Unauthorized" };
      return { success: false, message: `Error: ${response.status}` };
    }

    const data = await response.json();
    setUrls(prev => [data, ...prev]);
    return { success: true };
  }
  async function deleteUrl(_id){
    const url = `https://localhost:7166/shorturl/${_id}`;
        const response = await fetch(url,{
          method:"DELETE",
          headers:{
            "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`
          }
        })
        if (!response.ok) {
            alert(` Error: ${response.status}`);
            return;
        }  
        setUrls(prev => prev.filter(u => u.id !== _id));
  }
  return (
    <div>
      <NewUrlForm onAddUrl={addUrl} />
      <table>
          <thead>
        <tr>
            <th>ID</th>
            <th>Original URL</th>
            <th>Short URL</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {
            urls.map(u =>(<ShortUrlElem key={u.id} url={u} onDelete={deleteUrl} />))}

        </tbody>
    </table>
    </div>
  );
}

export default ShortUrlsList;
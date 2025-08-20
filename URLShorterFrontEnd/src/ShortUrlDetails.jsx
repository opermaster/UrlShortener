import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ShortUrlDetails() {
  const { id } = useParams(); 
  const [urlInfo, setUrlInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (!token) {
      navigate("/"); 
      return;
    }

    async function fetchUrlInfo() {
      try {
        const response = await fetch(`https://localhost:7166/shorturl/get_info/${id}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });

        if (response.status === 401) {
          navigate("/"); 
          return;
        }

        const data = await response.json();
        setUrlInfo(data);
      } catch (err) {
        console.error(err);
      }
    }

    fetchUrlInfo();
  }, [id, navigate]);

  if (!urlInfo) return <p>Loading...</p>;

  return (
    <div>
      <h2>Short URL Details</h2>
      <p><b>ID:</b> {urlInfo.id}</p>
      <p><b>Original URL:</b> {urlInfo.originalUrl}</p>
      <p><b>Short URL:</b> {urlInfo.url}</p>
      <p><b>Created By:</b> {urlInfo.userId}</p>
      <p><b>Created Date:</b> {new Date(urlInfo.createdDate).toLocaleString()}</p>
      <p><b>User Login:</b> {urlInfo.user.login}</p>
      <p><b>User Id:</b> {urlInfo.user.id}</p>
    </div>
  );
}

export default ShortUrlDetails;

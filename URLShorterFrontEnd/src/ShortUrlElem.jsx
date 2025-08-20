import React from "react";
function ShortUrlElem({ url ,onDelete}){
	return (
		<tr>
    		<td><a id="short_elem" href={`/shorturldetails/${url.id}`}><b>{url.id} </b></a></td>
    		<td><b id="short_elem">{url.originalUrl} </b></td>
    		<td><b id="short_elem">{url.url} </b></td>
    		<td><button id="short_elem" id="button_submit"onClick={()=>onDelete(url.id)}>Delete</button></td>
    	</tr>
  );
}

export default ShortUrlElem;
import { useState } from 'react'
import "./Styles/style.css"

function NewUrlForm({ onAddUrl }){
	const [newUrl, setUrl] = useState("");
	const [message, setMessage] = useState("");
	async function handleAdd() {
    if (!newUrl) {
      setMessage("URL cannot be empty");
      return;
    }

    try {
      const result = await onAddUrl(newUrl); 
      if (result.success) {
        setMessage("URL added successfully");
        setNewUrl(""); 
      } else {
        setMessage(result.message);
      }
    } catch (err) {
      console.error(err);
      setMessage("Network error");
    }
  }
	return (<div id="input_form">
			<b>New Url:</b>
            <input id="text_input" type="text" value={newUrl} onChange={(e)=>setUrl(e.target.value)} />
            <br />
            <button id="button_submit" onClick={handleAdd}>Add new Url</button>
            <br />
            <b>{message}</b>
		</div>)
}

export default NewUrlForm;
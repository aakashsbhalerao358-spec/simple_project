
//13-1-2026
  //Form Submit example
import { useState } from "react";


function FormApp() {
    const [email, setEmail] = useState("");
    const handelSubmit = (e) =>{
        e.preventDefault();//avoid to refresh the page 
    alert(`Form submit with email:${email}`);
};
return (
    <form action="" onSubmit={handelSubmit}>
        <input type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="enteremail" required />
        <button type="submit">Submit</button>
    </form>
)}

export default FormApp;
const addComment = (user:string,comment:string, id:string)=> // already login or not
    fetch('http://localhost:5000/addComment',{
      method:'POST',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      },
      body:JSON.stringify({
        user,comment,id
      }),
     
      credentials: 'include'
    
    })

  export default addComment;
const  getComment = async (id: string)=> 
    fetch('http://localhost:5000/getComment/'+id,{
      method:'GET',
      headers: {
    
          Accept:"application/json",
          "Content-Type":"application/json"
      }
     ,
      credentials:"include"
      
    
    })

  export default getComment;
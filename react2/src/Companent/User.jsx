import React from 'react'

const User = ({el,setData}) => {
    function deleteuser(id){
setData(prev=>prev.filter(el=>el.id!=id))
    }
  return (
    <div style={{padding:'30px',width:'200px',textAlign:'center',border:'3px solid black',borderRadius:'20px',boxShadow:'0px 0px 10px black'}}>
         <img style={{width:'120px',borderRadius:'20px',boxShadow:'0px 0px 10px black'}} src={el.images} alt="" />
       <h2>{el.name}</h2>
      
       <button style={{padding:'9px 18px', borderRadius:'10px' ,border:'2px solid red',color:'red',boxShadow:'0px 0px 10px red'}} onClick={()=>{deleteuser(el.id)}}>Delete</button>
    </div>
  )
}

export default User

import React from 'react'
import githubData from "../assets/github.json";
import Macwindow from "./macwindow.jsx";

const Gitcard =({data =  {
    id : 1,
    title : "",
    description : "",
    tag : [],
    repolink : "",
    demolink : ""

}})=>{
    return <div className="gitcard">
        <img src={data.img} alt="" />
        <h1>{data.title}</h1>
        <p>{data.description}</p>
        <div className="tags">
            {
            data.tag.map(tag => <p className='tag'>{tag}</p>)
            }
        </div>
        <div className="urls">
            <a href={data.repolink}>Repository</a>
            <a href={data.demolink}>Demo</a>
        </div>
    </div>
}

const github = () => {
  return (
    <Macwindow >  
        <div className="card">
            {githubData.map(project =>{
                return <Gitcard data={project}/>
            })}
        </div>
    </Macwindow>

  )
}

export default github
import React from 'react'
import githubData from "../assets/github.json";
import Macwindow from "./macwindow.jsx";

const Gitcard =({data =  {
    id : 1,
    image : "",
    title : "",
    description : "",
    tags : [],
    repolink : "",
    demolink : ""

}})=>{
    return <div className="gitcard">
        <img src={data.image} alt="" />
        <h1>{data.title}</h1>
        <p>{data.description}</p>
        <div className="tags">
            {
            data.tags.map(tags => <p className='tag'>{tags}</p>)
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
                return <div>
                    <Gitcard data={project} />
                </div>
              
            })}
        </div>
    </Macwindow>

  )
}

export default github
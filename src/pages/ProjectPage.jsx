import { useParams } from "react-router-dom";
import {useNavigate} from 'react-router-dom'
import AddCorpus from "../components/AddCorpus";
import { useEffect, useState } from "react";
import { corpusAPI } from "../services/api";

const ProjectPage = () => {
    const [corpus, setCorpus] = useState(null)
    const navigate = useNavigate()
    const {id:projectId} = useParams()
const handleNavigate = () => {
    navigate('/')
}

useEffect(() => {
    corpusAPI.getCorpus(projectId).then((corpus) => {
      setCorpus(corpus)
        console.log("corpus is ",corpus)
        console.log("corpus length is ",corpus.length)
    })
}, [projectId])


 

  return <div>
    {corpus? corpus.id  ?<div>Corpus exists</div>: <AddCorpus onNavigate={handleNavigate} projectId={projectId} /> : <div>loading...</div>}

  </div>;
}; 

export default ProjectPage;
import { useParams } from "react-router-dom";


const ProjectPage = () => {
    const {id:projectId} = useParams()

 

  return <div>ProjectPage for {projectId}</div>;
}; 

export default ProjectPage;
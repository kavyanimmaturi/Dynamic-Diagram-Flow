import { createContext, useState } from "react";
import metaData from "../Data/metaData.json";


export const DiagramContext = createContext();

export const DiagramProvider = ({children}) => {
    const [nodes,setNodes] = useState(metaData.nodes);
    const [edges,setEdges] = useState(metaData.edges);
    

    const addNode = (node) => setNodes([...nodes,node]);

    const updateNode = (id,data) => {
       setNodes(nodes.map(n => (n.id === id ? {...n, data : {...n.data,...data}} : n)));
    }
    
     const removeNode = (id) =>{
         setNodes(nodes.filter(n => n.id !== id));
         setEdges(edges.filter(e => e.source !== id && e.target !== id));
     }
     const addEdge = (edge) => setEdges((edge) => [...edges,edge]);
     const removeEdge = (id) => setEdges((prev) => prev.filter((e) => e.id !== id));

     const onNodeDragStop = (event, node) => {
      setNodes(nodes.map(n => (n.id === node.id ? {...n, position:node.position} : n)));
     };

     return (
        <DiagramContext.Provider
          value={{nodes,edges,addNode, updateNode,
            removeNode,addEdge,removeEdge,onNodeDragStop}}>
            {children}
        </DiagramContext.Provider>
     )
   
};